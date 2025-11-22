const path = require("path");

console.log("Current file info: \n");

console.log("filename: ", __filename);

console.log("Directory: ", __dirname);

console.log("\n" + "-".repeat(50) + "\n");

const filePath = "/nazmul/documents/next-level.pdf";

console.log("Analyzing path: ", filePath, "\n");

console.log("Directory: ", path.dirname(filePath));
console.log("Base Name: ", path.basename(filePath));
console.log("File Extension: ", path.extname(filePath));

console.log("File Name:", path.basename(filePath, path.extname(filePath)));

console.log("\n" + "-".repeat(50) + "\n");

const parsedPath = path.parse(filePath);
console.log("Parsed path object: ", parsedPath);
console.log("\n" + "-".repeat(50) + "\n");

console.log("formatted path: ", path.format(parsedPath));
