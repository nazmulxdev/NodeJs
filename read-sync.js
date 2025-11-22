const fs = require("fs");

console.log("Start Reading...");

try {
  const data = fs.readFileSync("./data/diary.txt", "utf-8");
  console.log("File Content:");
  console.log(data);
} catch (error) {
  console.error(error.message);
}

console.log("Finished");
