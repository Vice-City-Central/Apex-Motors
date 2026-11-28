import { createInterface } from "node:readline";
import { DatabaseSync } from "node:sqlite";
import { createOwnerAccount, initializeDatabase, ApiError } from "../local-server.mjs";

function ask(question) {
  const prompt = createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => prompt.question(question, (answer) => {
    prompt.close();
    resolve(answer.trim());
  }));
}

function askSecret(question) {
  if (!process.stdin.isTTY || !process.stdout.isTTY) {
    throw new Error("Run this command in an interactive terminal so the password is not echoed.");
  }
  return new Promise((resolve, reject) => {
    let value = "";
    process.stdout.write(question);
    process.stdin.setRawMode(true);
    process.stdin.resume();
    const onData = (chunk) => {
      for (const character of chunk.toString("utf8")) {
        if (character === "\u0003") {
          process.stdin.off("data", onData);
          process.stdin.setRawMode(false);
          process.stdin.pause();
          reject(new Error("Admin setup cancelled."));
          return;
        }
        if (character === "\r" || character === "\n") {
          process.stdin.off("data", onData);
          process.stdin.setRawMode(false);
          process.stdin.pause();
          process.stdout.write("\n");
          resolve(value);
          return;
        }
        if (character === "\u007f" || character === "\b") {
          value = value.slice(0, -1);
        } else if (character >= " " && character !== "\u007f") {
          value += character;
        }
      }
    };
    process.stdin.on("data", onData);
  });
}

let db;
try {
  db = initializeDatabase();
  const email = await ask("Owner email: ");
  const password = await askSecret("Password (14-128 characters; input hidden): ");
  const confirmation = await askSecret("Confirm password (input hidden): ");
  if (password !== confirmation) throw new Error("Passwords do not match.");
  createOwnerAccount(db, email, password);
  console.log("Owner account created. Sign in at http://localhost:8000/admin.html.");
} catch (error) {
  console.error(error instanceof ApiError ? error.message : `Admin setup failed: ${error.message}`);
  process.exitCode = 1;
} finally {
  db?.close();
}
