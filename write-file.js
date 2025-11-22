const fs = require("fs");

const content1 = "This is a content \n nodejs is super cool.";

try {
  fs.writeFileSync("./output/test-sync.txt", content1);
  console.log("file written sync.");
} catch (error) {
  console.error(error.message);
}

const content2 = "this is a content 2.\nAsynchronous.";
fs.writeFile("./output//test-async.txt", content2, (error) => {
  if (error) {
    console.error(error.message);
  } else {
    console.log("File written successfully");
  }
});
