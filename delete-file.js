// fs.unlink

const fs = require("fs");

fs.writeFileSync("./output/temp.txt", "This is a temp file.");

console.log("Temp file created");

if (fs.existsSync("./output/temp.txt")) {
  console.log("File exist");
  fs.unlinkSync("./output/temp.txt");
  console.log("file deleted successfully.");
} else {
  console.log("file does not exist.");
}

try {
  fs.unlinkSync("./output/temp.txt");
} catch (err) {
  console.log(err.message);
}

fs.writeFile("./output/temp2.txt", "Another Temp file", (error) => {
  if (error) return console.log(error.message);
  console.log("another temp file created async");
  fs.unlink("./output/temp2.txt", (error) => {
    if (error) console.log(error.message);
    console.log("file has deleted successfully.");
  });
});
