// one way hash

const crypto = require("crypto");

console.log("\nMD5 Hash: ");

const md5Hash = crypto.createHash("md5").update("password123").digest("hex");

console.log("Password : password123");

console.log("md5 Hash password : ", md5Hash);

// sha256 hash

const sha256 = crypto.createHash("sha256").update("Nazmul@285$.").digest("hex");
const sha2561 = crypto
  .createHash("sha256")
  .update("Nazmul@285$.")
  .digest("hex");

console.log("\n" + sha256 + "\n" + sha2561);

// sha512 hashing

const sha512 = crypto.createHash("sha512").update("Nazmul@285$.").digest("hex");

console.log("\n" + sha512 + "\n");
