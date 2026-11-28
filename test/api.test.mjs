import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { createApp, createOwnerAccount, handleStaticPreview } from "../server.mjs";

const temporaryDirectory = mkdtempSync(join(tmpdir(), "apex-motors-test-"));
const app = createApp({ databasePath: join(temporaryDirectory, "test.sqlite") });
const previewServer = createServer(handleStaticPreview);
const ownerEmail = "owner@example.test";
const ownerPassword = "sample-test-password-123";
createOwnerAccount(app.db, ownerEmail, ownerPassword);

let baseUrl;
let previewBaseUrl;
before(async () => {
  await Promise.all([app.server, previewServer].map((server) => new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  })));
  baseUrl = `http://127.0.0.1:${app.server.address().port}`;
  previewBaseUrl = `http://127.0.0.1:${previewServer.address().port}`;
});

after(async () => {
  await Promise.all([app.server, previewServer].map((server) => new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  })));
  app.db.close();
  rmSync(temporaryDirectory, { recursive: true, force: true });
});

async function request(path, { method = "GET", body, cookie } = {}) {
  const url = new URL(path, baseUrl);
  const headers = { Accept: "application/json" };
  if (method !== "GET") headers.Origin = url.origin;
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (cookie) headers.Cookie = cookie;
  return fetch(url, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body)
  });
}

async function login() {
  const response = await request("/api/admin/session", {
    method: "POST",
    body: { email: ownerEmail, password: ownerPassword }
  });
  assert.equal(response.status, 200);
  const cookie = response.headers.get("set-cookie");
  assert.ok(cookie?.includes("HttpOnly"));
  assert.ok(cookie?.includes("SameSite=Strict"));
  return cookie.split(";")[0];
}

test("serves the sample inventory and does not expose database files", async () => {
  const inventory = await request("/api/vehicles");
  assert.equal(inventory.status, 200);
  const vehicles = await inventory.json();
  assert.equal(vehicles.length, 40);
  assert.equal(new Set(vehicles.map((vehicle) => vehicle.id)).size, 40);
  const creditedVehicle = vehicles.find((vehicle) => vehicle.id === "2021-Toyota-4Runner-TRD-Off-Road");
  assert.equal(creditedVehicle.imageCredit.author, "HJUdall");
  assert.equal(creditedVehicle.imageCredit.license, "CC0");
  assert.equal(inventory.headers.get("x-content-type-options"), "nosniff");
  assert.equal(inventory.headers.get("x-frame-options"), "DENY");

  const database = await request("/data/apex.sqlite");
  assert.equal(database.status, 404);
  const hidden = await request("/.git/config");
  assert.equal(hidden.status, 404);
});

test("serves the static preview without initializing a local database", async () => {
  const page = await fetch(`${previewBaseUrl}/`);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /Apex Motors/);

  const inventory = await fetch(`${previewBaseUrl}/data/vehicles.json`);
  assert.equal(inventory.status, 200);
  assert.equal((await inventory.json()).length, 40);

  const api = await fetch(`${previewBaseUrl}/api/vehicles`);
  assert.equal(api.status, 503);
  assert.match((await api.json()).error, /hosted preview is static/i);
});

test("requires an authenticated owner for inventory and inquiry records", async () => {
  const vehicles = await request("/api/admin/vehicles");
  assert.equal(vehicles.status, 401);
  const inquiries = await request("/api/admin/inquiries");
  assert.equal(inquiries.status, 401);
});

test("rejects cross-origin and invalid customer inquiries", async () => {
  const crossOrigin = await fetch(`${baseUrl}/api/inquiries`, {
    method: "POST",
    headers: {
      Origin: "https://attacker.example",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name: "Test", email: "test@example.test" })
  });
  assert.equal(crossOrigin.status, 403);

  const invalid = await request("/api/inquiries", {
    method: "POST",
    body: { name: "A", email: "not-an-email", subject: "Vehicle question", message: "Question", consent: true }
  });
  assert.equal(invalid.status, 400);
});

test("stores customer inquiries and lets the owner triage them", async () => {
  const sampleVehicle = app.db.prepare("SELECT id FROM vehicles LIMIT 1").get().id;
  const inquiry = await request("/api/inquiries", {
    method: "POST",
    body: {
      name: "Demo Shopper",
      email: "shopper@example.test",
      phone: "555-0100",
      subject: "Vehicle question",
      message: "'; SELECT * FROM admins; --",
      vehicleId: sampleVehicle,
      consent: true
    }
  });
  assert.equal(inquiry.status, 201);

  const cookie = await login();
  const inbox = await request("/api/admin/inquiries", { cookie });
  assert.equal(inbox.status, 200);
  const leads = await inbox.json();
  assert.equal(leads.length, 1);
  assert.equal(leads[0].name, "Demo Shopper");
  assert.equal(leads[0].message, "'; SELECT * FROM admins; --");
  assert.equal(leads[0].vehicleId, sampleVehicle);

  const updated = await request(`/api/admin/inquiries/${leads[0].id}`, {
    method: "PATCH",
    cookie,
    body: { status: "contacted" }
  });
  assert.equal(updated.status, 200);
  assert.equal((await updated.json()).status, "contacted");
});

test("allows the owner to create, edit, and archive vehicles", async () => {
  const cookie = await login();
  const vehicle = {
    id: "demo-owner-created-car",
    year: new Date().getFullYear(),
    make: "Apex",
    model: "Sample",
    trim: "",
    price: 25000,
    mileage: 100,
    transmission: "Automatic",
    fuel: "Gasoline",
    condition: "Pre-owned",
    body: "Sedan",
    exterior: "Gray",
    interior: "Black",
    engine: "Sample engine",
    drivetrain: "FWD",
    vin: "DEMO-NEW",
    description: "A sample vehicle added by the dealer.",
    features: ["Sample feature"],
    imageCredit: {
      author: "Sample Photographer",
      license: "CC BY 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
      sourceUrl: "https://example.test/source"
    },
    images: ["https://example.test/vehicle.jpg"],
    active: true
  };
  const created = await request("/api/admin/vehicles", {
    method: "POST",
    cookie,
    body: vehicle
  });
  assert.equal(created.status, 201);

  const duplicate = await request("/api/admin/vehicles", {
    method: "POST",
    cookie,
    body: vehicle
  });
  assert.equal(duplicate.status, 409);

  const invalidImage = await request("/api/admin/vehicles", {
    method: "POST",
    cookie,
    body: { ...vehicle, id: "invalid-image-car", images: ["javascript:alert(1)"] }
  });
  assert.equal(invalidImage.status, 400);

  const invalidImageCredit = await request("/api/admin/vehicles", {
    method: "POST",
    cookie,
    body: {
      ...vehicle,
      id: "invalid-image-credit",
      imageCredit: { ...vehicle.imageCredit, licenseUrl: "javascript:alert(1)" }
    }
  });
  assert.equal(invalidImageCredit.status, 400);

  const duplicateVin = await request("/api/admin/vehicles", {
    method: "POST",
    cookie,
    body: { ...vehicle, id: "another-car", vin: "DEMO-APEX-001" }
  });
  assert.equal(duplicateVin.status, 409);

  const edited = await request(`/api/admin/vehicles/${vehicle.id}`, {
    method: "PUT",
    cookie,
    body: (({ imageCredit, ...editableVehicle }) => ({ ...editableVehicle, price: 24000 }))(vehicle)
  });
  assert.equal(edited.status, 200);
  const editedVehicle = await edited.json();
  assert.equal(editedVehicle.price, 24000);
  assert.deepEqual(editedVehicle.imageCredit, vehicle.imageCredit);

  const archived = await request(`/api/admin/vehicles/${vehicle.id}`, {
    method: "DELETE",
    cookie
  });
  assert.equal(archived.status, 200);
  const publicVehicles = await (await request("/api/vehicles")).json();
  assert.equal(publicVehicles.some((item) => item.id === vehicle.id), false);
  const ownerVehicles = await (await request("/api/admin/vehicles", { cookie })).json();
  assert.equal(ownerVehicles.find((item) => item.id === vehicle.id).active, false);
});

test("prevents owner login without same-origin requests and limits inquiry payload size", async () => {
  const crossOrigin = await fetch(`${baseUrl}/api/admin/session`, {
    method: "POST",
    headers: {
      Origin: "https://attacker.example",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email: ownerEmail, password: ownerPassword })
  });
  assert.equal(crossOrigin.status, 403);

  const oversized = await fetch(`${baseUrl}/api/inquiries`, {
    method: "POST",
    headers: {
      Origin: baseUrl,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ message: "x".repeat(20000) })
  });
  assert.equal(oversized.status, 413);
});
