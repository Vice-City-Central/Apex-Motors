import { createServer as createHttpServer } from "node:http";
import { createHash, randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { readFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL(".", import.meta.url));
const DEFAULT_DATABASE = join(ROOT, "data", "apex.sqlite");
const DEFAULT_SEED = join(ROOT, "data", "vehicles.json");
const SESSION_COOKIE = "apex_session";
const SESSION_LIFETIME = 8 * 60 * 60 * 1000;
const MAX_BODY_BYTES = 16 * 1024;
const TRANSMISSIONS = new Set(["Automatic", "CVT", "Manual", "Single-Speed"]);
const CONDITIONS = new Set(["New", "Pre-owned"]);
const LEAD_STATUSES = new Set(["new", "contacted", "closed"]);
const CONTENT_TYPES = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".ico", "image/x-icon"],
  [".jpg", "image/jpeg"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".webp", "image/webp"]
]);

export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function hash(value) {
  return createHash("sha256").update(value).digest("hex");
}

function requiredText(value, label, maximum) {
  if (typeof value !== "string") {
    throw new ApiError(400, `${label} is required.`);
  }
  const cleaned = value.trim();
  if (!cleaned || cleaned.length > maximum) {
    throw new ApiError(400, `${label} must be between 1 and ${maximum} characters.`);
  }
  return cleaned;
}

function optionalText(value, label, maximum) {
  if (value === undefined || value === null || value === "") return "";
  if (typeof value !== "string" || value.trim().length > maximum) {
    throw new ApiError(400, `${label} must be at most ${maximum} characters.`);
  }
  return value.trim();
}

function requiredHttpsUrl(value, label) {
  const text = requiredText(value, label, 2048);
  let parsed;
  try {
    parsed = new URL(text);
  } catch {
    throw new ApiError(400, `${label} must be a valid HTTPS URL.`);
  }
  if (parsed.protocol !== "https:") {
    throw new ApiError(400, `${label} must be a valid HTTPS URL.`);
  }
  return parsed.href;
}

function validInteger(value, label, minimum, maximum) {
  if (!Number.isSafeInteger(value) || value < minimum || value > maximum) {
    throw new ApiError(400, `${label} must be a whole number between ${minimum} and ${maximum}.`);
  }
  return value;
}

export function validateVehicle(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new ApiError(400, "A vehicle object is required.");
  }

  const year = validInteger(input.year, "Year", 1980, new Date().getFullYear() + 2);
  const price = validInteger(input.price, "Price", 1, 2000000);
  const mileage = validInteger(input.mileage, "Mileage", 0, 1500000);
  const transmission = requiredText(input.transmission, "Transmission", 40);
  const condition = requiredText(input.condition, "Condition", 40);
  if (!TRANSMISSIONS.has(transmission)) {
    throw new ApiError(400, "Choose a supported transmission.");
  }
  if (!CONDITIONS.has(condition)) {
    throw new ApiError(400, "Choose New or Pre-owned condition.");
  }

  const features = input.features;
  if (!Array.isArray(features) || features.length > 30
      || features.some((feature) => typeof feature !== "string" || !feature.trim() || feature.length > 100)) {
    throw new ApiError(400, "Provide up to 30 valid vehicle features.");
  }
  const images = input.images;
  if (!Array.isArray(images) || images.length < 1 || images.length > 12) {
    throw new ApiError(400, "Provide between 1 and 12 image URLs.");
  }
  const cleanImages = images.map((image) => {
    const url = requiredText(image, "Image URL", 2048);
    let parsed;
    try {
      parsed = new URL(url);
    } catch {
      throw new ApiError(400, "Each image must use a valid HTTPS URL.");
    }
    if (parsed.protocol !== "https:") {
      throw new ApiError(400, "Each image must use a valid HTTPS URL.");
    }
    return parsed.href;
  });

  const active = input.active === undefined ? true : input.active;
  if (typeof active !== "boolean") {
    throw new ApiError(400, "Vehicle availability must be true or false.");
  }
  const specSource = optionalText(input.specSource, "Specification source URL", 2048);
  if (specSource) {
    let parsedSource;
    try {
      parsedSource = new URL(specSource);
    } catch {
      throw new ApiError(400, "Specification source must be a valid HTTPS URL.");
    }
    if (parsedSource.protocol !== "https:") {
      throw new ApiError(400, "Specification source must be a valid HTTPS URL.");
    }
  }

  let imageCredit;
  if (input.imageCredit !== undefined) {
    const credit = input.imageCredit;
    if (!credit || typeof credit !== "object" || Array.isArray(credit)) {
      throw new ApiError(400, "Image credit must be a valid object.");
    }
    imageCredit = {
      author: requiredText(credit.author, "Image credit author", 120),
      license: requiredText(credit.license, "Image license", 80),
      licenseUrl: requiredHttpsUrl(credit.licenseUrl, "Image license URL"),
      sourceUrl: requiredHttpsUrl(credit.sourceUrl, "Image source URL")
    };
  }

  const id = requiredText(input.id, "Vehicle ID", 80);
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]{0,79}$/.test(id)) {
    throw new ApiError(400, "Vehicle ID may contain only letters, numbers, periods, underscores, and hyphens.");
  }

  return {
    id,
    year,
    make: requiredText(input.make, "Make", 60),
    model: requiredText(input.model, "Model", 80),
    trim: optionalText(input.trim, "Trim", 80),
    price,
    mileage,
    transmission,
    fuel: requiredText(input.fuel, "Fuel type", 40),
    condition,
    body: requiredText(input.body, "Body style", 40),
    exterior: optionalText(input.exterior, "Exterior color", 60),
    interior: optionalText(input.interior, "Interior color", 60),
    engine: optionalText(input.engine, "Engine", 80),
    drivetrain: optionalText(input.drivetrain, "Drivetrain", 40),
    vin: optionalText(input.vin, "VIN", 40),
    description: requiredText(input.description, "Description", 2000),
    features: features.map((feature) => feature.trim()),
    images: cleanImages,
    ...(imageCredit ? { imageCredit } : {}),
    active,
    specSource,
    reviewNotes: optionalText(input.reviewNotes, "Internal review notes", 500)
  };
}

export function initializeDatabase({
  databasePath = DEFAULT_DATABASE,
  seedPath = DEFAULT_SEED
} = {}) {
  mkdirSync(dirname(databasePath), { recursive: true });
  const db = new DatabaseSync(databasePath);
  db.exec(`
    PRAGMA foreign_keys = ON;
    PRAGMA busy_timeout = 5000;
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS vehicles (
      id TEXT PRIMARY KEY,
      payload TEXT NOT NULL,
      active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE UNIQUE INDEX IF NOT EXISTS vehicles_unique_vin
      ON vehicles(json_extract(payload, '$.vin'))
      WHERE json_extract(payload, '$.vin') IS NOT NULL
        AND json_extract(payload, '$.vin') <> '';
    CREATE TABLE IF NOT EXISTS admins (
      email TEXT PRIMARY KEY,
      salt TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sessions (
      token_hash TEXT PRIMARY KEY,
      email TEXT NOT NULL REFERENCES admins(email) ON DELETE CASCADE,
      expires_at INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expires_at);
    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      vehicle_id TEXT REFERENCES vehicles(id),
      status TEXT NOT NULL DEFAULT 'new'
        CHECK (status IN ('new', 'contacted', 'closed')),
      consent_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS inquiries_created ON inquiries(created_at DESC);
  `);

  const count = db.prepare("SELECT COUNT(*) AS count FROM vehicles").get().count;
  if (count === 0) {
    const seedVehicles = JSON.parse(readFileSync(seedPath, "utf8"));
    if (!Array.isArray(seedVehicles) || seedVehicles.length === 0) {
      throw new Error("The initial vehicle inventory is empty.");
    }
    const insert = db.prepare(
      "INSERT INTO vehicles (id, payload, active, created_at, updated_at) VALUES (?, ?, ?, ?, ?)"
    );
    const now = new Date().toISOString();
    db.exec("BEGIN IMMEDIATE");
    try {
      for (const rawVehicle of seedVehicles) {
        const vehicle = validateVehicle({ ...rawVehicle, active: true });
        insert.run(vehicle.id, JSON.stringify(vehicle), 1, now, now);
      }
      db.exec("COMMIT");
    } catch (error) {
      db.exec("ROLLBACK");
      throw error;
    }
  }

  return db;
}

export function createOwnerAccount(db, emailInput, passwordInput) {
  const email = requiredText(emailInput, "Email", 254).toLocaleLowerCase("en-US");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new ApiError(400, "Enter a valid email address.");
  }
  if (typeof passwordInput !== "string" || passwordInput.length < 14 || passwordInput.length > 128) {
    throw new ApiError(400, "Password must be between 14 and 128 characters.");
  }
  if (db.prepare("SELECT 1 FROM admins LIMIT 1").get()) {
    throw new ApiError(409, "An owner account already exists.");
  }

  const salt = randomBytes(16).toString("hex");
  const passwordHash = scryptSync(passwordInput, salt, 64).toString("hex");
  db.prepare("INSERT INTO admins (email, salt, password_hash, created_at) VALUES (?, ?, ?, ?)")
    .run(email, salt, passwordHash, new Date().toISOString());
  return email;
}

function setSecurityHeaders(request, response) {
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("X-Frame-Options", "DENY");
  response.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  response.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  response.setHeader(
    "Content-Security-Policy",
    "default-src 'self'; img-src 'self' https:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; script-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'"
  );
  response.setHeader("Cache-Control", "no-store");
  if (isSecureRequest(request)) {
    response.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }
}

function isSecureRequest(request) {
  if (request.socket.encrypted) return true;
  return process.env.APEX_TRUST_PROXY === "1"
    && request.headers["x-forwarded-proto"] === "https";
}

function verifySameOrigin(request) {
  const origin = request.headers.origin;
  const trustedProxy = process.env.APEX_TRUST_PROXY === "1";
  const forwardedHost = trustedProxy ? request.headers["x-forwarded-host"] : undefined;
  const host = forwardedHost || request.headers.host;
  const protocol = isSecureRequest(request) ? "https:" : "http:";
  if (!origin || !host) throw new ApiError(403, "A same-origin browser request is required.");
  let parsedOrigin;
  try {
    parsedOrigin = new URL(origin);
  } catch {
    throw new ApiError(403, "The request origin is not allowed.");
  }
  if (parsedOrigin.origin !== `${protocol}//${host}`) {
    throw new ApiError(403, "The request origin is not allowed.");
  }
}

function createRateLimiter(clock = Date.now) {
  const buckets = new Map();
  return (request, key, limit, windowMs) => {
    const now = clock();
    const clientHash = hash(request.socket.remoteAddress || "unknown");
    const bucketKey = `${key}:${clientHash}`;
    let bucket = buckets.get(bucketKey);
    if (!bucket || now - bucket.startedAt >= windowMs) {
      bucket = { startedAt: now, count: 0 };
      buckets.set(bucketKey, bucket);
    }
    bucket.count += 1;
    if (buckets.size > 2000) {
      for (const [storedKey, storedBucket] of buckets) {
        if (now - storedBucket.startedAt >= windowMs) buckets.delete(storedKey);
      }
      while (buckets.size > 2000) {
        buckets.delete(buckets.keys().next().value);
      }
    }
    return bucket.count > limit;
  };
}

async function readJson(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw new ApiError(413, "Request body is too large.");
    chunks.push(chunk);
  }
  if (!size) throw new ApiError(400, "A JSON request body is required.");
  try {
    const parsed = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Expected an object.");
    }
    return parsed;
  } catch {
    throw new ApiError(400, "Request body must be valid JSON.");
  }
}

function sendJson(response, status, payload, additionalHeaders = {}) {
  const body = payload === null ? "" : JSON.stringify(payload);
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    ...additionalHeaders
  });
  response.end(body);
}

function sessionCookie(value, request, maxAge) {
  const secure = isSecureRequest(request) ? "; Secure" : "";
  return `${SESSION_COOKIE}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}

function readSession(db, request, clock) {
  const cookie = (request.headers.cookie || "")
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${SESSION_COOKIE}=`));
  if (!cookie) return null;
  const token = cookie.slice(SESSION_COOKIE.length + 1);
  if (!/^[a-f0-9]{64}$/.test(token)) return null;
  const tokenHash = hash(token);
  const session = db.prepare(
    "SELECT sessions.email, sessions.expires_at FROM sessions JOIN admins USING (email) WHERE token_hash = ?"
  ).get(tokenHash);
  if (!session || session.expires_at <= clock()) {
    if (session) db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(tokenHash);
    return null;
  }
  return { email: session.email, tokenHash };
}

function requireOwner(db, request, clock) {
  const session = readSession(db, request, clock);
  if (!session) throw new ApiError(401, "Sign in to access dealer tools.");
  return session;
}

function listVehicles(db, includeArchived = false) {
  const rows = includeArchived
    ? db.prepare("SELECT payload, active FROM vehicles ORDER BY created_at DESC").all()
    : db.prepare("SELECT payload, active FROM vehicles WHERE active = 1 ORDER BY created_at DESC").all();
  return rows.map((row) => {
    const vehicle = { ...JSON.parse(row.payload), active: Boolean(row.active) };
    if (!includeArchived) delete vehicle.reviewNotes;
    return vehicle;
  });
}

function listInquiries(db) {
  return db.prepare(`
    SELECT inquiries.id, inquiries.name, inquiries.email, inquiries.phone,
      inquiries.subject, inquiries.message, inquiries.vehicle_id AS vehicleId,
      inquiries.status, inquiries.consent_at AS consentAt, inquiries.created_at AS createdAt,
      vehicles.payload AS vehiclePayload
    FROM inquiries
    LEFT JOIN vehicles ON inquiries.vehicle_id = vehicles.id
    ORDER BY inquiries.created_at DESC
    LIMIT 200
  `).all().map((row) => ({
    id: row.id,
    name: row.name,
    email: row.email,
    phone: row.phone,
    subject: row.subject,
    message: row.message,
    vehicleId: row.vehicleId,
    vehicle: row.vehiclePayload ? JSON.parse(row.vehiclePayload) : null,
    status: row.status,
    consentAt: row.consentAt,
    createdAt: row.createdAt
  }));
}

function parsePathname(request) {
  try {
    return decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    throw new ApiError(400, "Invalid URL.");
  }
}

function serveStatic(request, response, pathname, root) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    throw new ApiError(405, "Method not allowed.");
  }
  const relativePath = pathname === "/" ? "index.html" : pathname.slice(1);
  if (relativePath.split(/[\\/]/).some((part) => !part || part.startsWith("."))) {
    throw new ApiError(404, "Page not found.");
  }
  const fullPath = resolve(root, relativePath);
  if (!fullPath.startsWith(`${resolve(root)}${sep}`)) {
    throw new ApiError(404, "Page not found.");
  }
  const contentType = CONTENT_TYPES.get(extname(fullPath).toLocaleLowerCase("en-US"));
  if (!contentType) throw new ApiError(404, "Page not found.");
  try {
    if (!statSync(fullPath).isFile()) throw new ApiError(404, "Page not found.");
    const content = readFileSync(fullPath);
    response.writeHead(200, {
      "Content-Type": contentType,
      "Content-Length": content.length,
      "Cache-Control": "no-store"
    });
    response.end(request.method === "HEAD" ? undefined : content);
  } catch (error) {
    if (error instanceof ApiError) throw error;
    if (error.code === "ENOENT" || error.code === "EISDIR") {
      throw new ApiError(404, "Page not found.");
    }
    throw error;
  }
}

export function handleStaticPreview(request, response) {
  setSecurityHeaders(request, response);
  try {
    const pathname = parsePathname(request);
    if (pathname.startsWith("/api/")) {
      sendJson(response, 503, {
        error: "The hosted preview is static. Run the Node server locally to use inquiry and dashboard features."
      });
      return;
    }
    serveStatic(request, response, pathname, ROOT);
  } catch (error) {
    if (response.headersSent) {
      response.destroy();
      return;
    }
    const status = error instanceof ApiError ? error.status : 500;
    if (status === 500) console.error("Static preview request failed:", error.message);
    sendJson(response, status, {
      error: status === 500 ? "The request could not be completed." : error.message
    });
  }
}

export default handleStaticPreview;

function validateInquiry(input, db) {
  const name = requiredText(input.name, "Name", 80);
  if (name.length < 2) throw new ApiError(400, "Name must be at least 2 characters.");
  const email = requiredText(input.email, "Email", 254).toLocaleLowerCase("en-US");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new ApiError(400, "Enter a valid email address.");
  }
  const phone = optionalText(input.phone, "Phone", 30);
  const subject = requiredText(input.subject, "Subject", 60);
  if (!["Vehicle question", "Scheduling a visit", "Website project", "General inquiry"].includes(subject)) {
    throw new ApiError(400, "Choose a valid inquiry topic.");
  }
  const message = requiredText(input.message, "Message", 2000);
  if (message.length < 5) throw new ApiError(400, "Message must be at least 5 characters.");
  if (input.consent !== true) throw new ApiError(400, "Please confirm the inquiry consent.");

  const vehicleId = optionalText(input.vehicleId, "Vehicle ID", 80);
  if (vehicleId && !db.prepare("SELECT 1 FROM vehicles WHERE id = ? AND active = 1").get(vehicleId)) {
    throw new ApiError(400, "That vehicle is no longer available.");
  }
  return { name, email, phone, subject, message, vehicleId };
}

function routeApi(db, request, response, pathname, limiter, clock) {
  if (request.method === "GET" && pathname === "/api/health") {
    sendJson(response, 200, { status: "ok", inquiryStorage: "local-database" });
    return;
  }
  if (request.method === "GET" && pathname === "/api/vehicles") {
    sendJson(response, 200, listVehicles(db));
    return;
  }
  if (request.method === "GET" && pathname === "/api/admin/session") {
    const session = readSession(db, request, clock);
    sendJson(response, 200, session
      ? { authenticated: true, email: session.email }
      : { authenticated: false });
    return;
  }
  if (pathname === "/api/admin/session" && request.method === "POST") {
    verifySameOrigin(request);
    if (limiter(request, "login", 8, 15 * 60 * 1000)) {
      throw new ApiError(429, "Too many sign-in attempts. Try again in 15 minutes.");
    }
    const body = request._jsonBody;
    const email = requiredText(body.email, "Email", 254).toLocaleLowerCase("en-US");
    if (typeof body.password !== "string" || body.password.length < 1 || body.password.length > 128) {
      throw new ApiError(400, "Password is required.");
    }
    const password = body.password;
    const account = db.prepare("SELECT email, salt, password_hash FROM admins WHERE email = ?").get(email);
    if (!account) throw new ApiError(401, "Email or password is incorrect.");
    const candidate = scryptSync(password, account.salt, 64);
    const expected = Buffer.from(account.password_hash, "hex");
    if (candidate.length !== expected.length || !timingSafeEqual(candidate, expected)) {
      throw new ApiError(401, "Email or password is incorrect.");
    }
    const token = randomBytes(32).toString("hex");
    const tokenHash = hash(token);
    const expiresAt = clock() + SESSION_LIFETIME;
    db.prepare("INSERT INTO sessions (token_hash, email, expires_at) VALUES (?, ?, ?)")
      .run(tokenHash, account.email, expiresAt);
    sendJson(response, 200, { authenticated: true, email: account.email }, {
      "Set-Cookie": sessionCookie(token, request, SESSION_LIFETIME / 1000)
    });
    return;
  }
  if (pathname === "/api/admin/session" && request.method === "DELETE") {
    verifySameOrigin(request);
    const session = readSession(db, request, clock);
    if (session) db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(session.tokenHash);
    sendJson(response, 200, { authenticated: false }, {
      "Set-Cookie": sessionCookie("", request, 0)
    });
    return;
  }
  if (pathname === "/api/inquiries" && request.method === "POST") {
    verifySameOrigin(request);
    if (limiter(request, "inquiry", 5, 15 * 60 * 1000)) {
      throw new ApiError(429, "Too many inquiries from this connection. Please try again later.");
    }
    if (typeof request._jsonBody.website === "string" && request._jsonBody.website.trim()) {
      sendJson(response, 202, { received: true });
      return;
    }
    const inquiry = validateInquiry(request._jsonBody, db);
    const createdAt = new Date(clock()).toISOString();
    const result = db.prepare(`
      INSERT INTO inquiries
        (name, email, phone, subject, message, vehicle_id, consent_at, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      inquiry.name, inquiry.email, inquiry.phone, inquiry.subject, inquiry.message,
      inquiry.vehicleId || null, createdAt, createdAt
    );
    sendJson(response, 201, { received: true, inquiryId: Number(result.lastInsertRowid) });
    return;
  }
  if (pathname.startsWith("/api/admin/")) {
    if (request.method !== "GET") verifySameOrigin(request);
    requireOwner(db, request, clock);

    if (pathname === "/api/admin/vehicles" && request.method === "GET") {
      sendJson(response, 200, listVehicles(db, true));
      return;
    }
    if (pathname === "/api/admin/vehicles" && request.method === "POST") {
      const vehicle = validateVehicle(request._jsonBody);
      const now = new Date(clock()).toISOString();
      if (db.prepare("SELECT 1 FROM vehicles WHERE id = ?").get(vehicle.id)) {
        throw new ApiError(409, "That vehicle ID already exists.");
      }
      if (vehicle.vin && db.prepare(
        "SELECT 1 FROM vehicles WHERE json_extract(payload, '$.vin') = ?"
      ).get(vehicle.vin)) {
        throw new ApiError(409, "That VIN or demo ID is already in the inventory.");
      }
      db.prepare("INSERT INTO vehicles (id, payload, active, created_at, updated_at) VALUES (?, ?, ?, ?, ?)")
        .run(vehicle.id, JSON.stringify(vehicle), Number(vehicle.active), now, now);
      sendJson(response, 201, vehicle);
      return;
    }
    const vehicleMatch = pathname.match(/^\/api\/admin\/vehicles\/([^/]+)$/);
    if (vehicleMatch && request.method === "PUT") {
      const id = vehicleMatch[1];
      const existingRow = db.prepare("SELECT payload FROM vehicles WHERE id = ?").get(id);
      if (!existingRow) throw new ApiError(404, "Vehicle not found.");
      const existingVehicle = JSON.parse(existingRow.payload);
      const submitted = request._jsonBody;
      const vehicleInput = { ...submitted, id };
      if (submitted && submitted.imageCredit === undefined && existingVehicle.imageCredit) {
        vehicleInput.imageCredit = existingVehicle.imageCredit;
      }
      const vehicle = validateVehicle(vehicleInput);
      if (vehicle.vin && db.prepare(
        "SELECT 1 FROM vehicles WHERE id <> ? AND json_extract(payload, '$.vin') = ?"
      ).get(id, vehicle.vin)) {
        throw new ApiError(409, "That VIN or demo ID is already in the inventory.");
      }
      const now = new Date(clock()).toISOString();
      const result = db.prepare(
        "UPDATE vehicles SET payload = ?, active = ?, updated_at = ? WHERE id = ?"
      ).run(JSON.stringify(vehicle), Number(vehicle.active), now, id);
      if (result.changes === 0) throw new ApiError(404, "Vehicle not found.");
      sendJson(response, 200, vehicle);
      return;
    }
    if (vehicleMatch && request.method === "DELETE") {
      const id = vehicleMatch[1];
      const row = db.prepare("SELECT payload FROM vehicles WHERE id = ?").get(id);
      if (!row) throw new ApiError(404, "Vehicle not found.");
      const vehicle = { ...JSON.parse(row.payload), active: false };
      db.prepare("UPDATE vehicles SET payload = ?, active = 0, updated_at = ? WHERE id = ?")
        .run(JSON.stringify(vehicle), new Date(clock()).toISOString(), id);
      sendJson(response, 200, { archived: true, id });
      return;
    }
    if (pathname === "/api/admin/inquiries" && request.method === "GET") {
      sendJson(response, 200, listInquiries(db));
      return;
    }
    const inquiryMatch = pathname.match(/^\/api\/admin\/inquiries\/(\d+)$/);
    if (inquiryMatch && request.method === "PATCH") {
      const status = requiredText(request._jsonBody.status, "Status", 20);
      if (!LEAD_STATUSES.has(status)) throw new ApiError(400, "Choose a valid inquiry status.");
      const result = db.prepare("UPDATE inquiries SET status = ? WHERE id = ?")
        .run(status, Number(inquiryMatch[1]));
      if (result.changes === 0) throw new ApiError(404, "Inquiry not found.");
      sendJson(response, 200, { id: Number(inquiryMatch[1]), status });
      return;
    }
    if (inquiryMatch && request.method === "DELETE") {
      const result = db.prepare("DELETE FROM inquiries WHERE id = ?").run(Number(inquiryMatch[1]));
      if (result.changes === 0) throw new ApiError(404, "Inquiry not found.");
      sendJson(response, 200, { deleted: true });
      return;
    }
    throw new ApiError(404, "Dealer endpoint not found.");
  }
  throw new ApiError(404, "API endpoint not found.");
}

export function createApp({
  databasePath = process.env.DATABASE_PATH || DEFAULT_DATABASE,
  seedPath = DEFAULT_SEED,
  siteRoot = ROOT,
  clock = Date.now
} = {}) {
  const db = initializeDatabase({ databasePath, seedPath });
  const limiter = createRateLimiter(clock);
  const server = createHttpServer(async (request, response) => {
    setSecurityHeaders(request, response);
    try {
      const pathname = parsePathname(request);
      if (pathname.startsWith("/api/")) {
        const hasBody = request.method === "POST" || request.method === "PUT"
          || request.method === "PATCH";
        if (hasBody && pathname !== "/api/admin/session") {
          request._jsonBody = await readJson(request);
        } else if (pathname === "/api/admin/session" && request.method === "POST") {
          request._jsonBody = await readJson(request);
        }
        routeApi(db, request, response, pathname, limiter, clock);
        return;
      }
      serveStatic(request, response, pathname, siteRoot);
    } catch (error) {
      if (response.headersSent) {
        response.destroy();
        return;
      }
      const status = error instanceof ApiError ? error.status : 500;
      if (status === 500) {
        console.error("Request failed:", error.message);
      }
      sendJson(response, status, {
        error: status === 500 ? "The request could not be completed." : error.message
      });
    }
  });
  return { server, db };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const { server } = createApp();
  const port = Number(process.env.PORT || 8000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be a valid TCP port.");
  }
  const host = process.env.HOST || "127.0.0.1";
  server.listen(port, host, () => {
    console.log(`Apex Motors demo ready at http://localhost:${port}`);
    console.log("Inquiry storage is local. No email or CRM delivery is configured.");
  });
}
