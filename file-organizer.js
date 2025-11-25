const fs = require("fs");

const path = require("path");

const sourceDir = path.join(__dirname, "output", "messy-files");

const organizedDir = path.join(__dirname, "output", "organized");

const categories = {
  images: [".jpg", ".png", ".jpeg", ".svg"],
  documents: [".pdf", ".doc", ".docx", ".txt", ".rtf"],
  videos: [".mp4", ".avi", ".mkv", ".mov", ".wmv"],
  audio: [".mp3", ".wav", ".flac", ".aac", ".ogg"],
  code: [".js", ".py", ".java", ".cpp", ".html", ".css"],
  archives: [".zip", ".rar", ".tar", ".gz", ".7z"],
  spreadsheets: [".xls", ".xlsx", ".csv"],
  others: [],
};

const testFiles = [
  "vacation.jpg",
  "report.pdf",
  "presentation.pptx",
  "music.mp3",
  "video.mp4",
  "script.js",
  "data.csv",
  "archive.zip",
  "photo.png",
  "notes.txt",
  "app.py",
  "movie.avi",
  "song.wav",
  "backup.tar.gz",
  "random.xyz",
  "nodejs.zip",
];

function initializeDirectories() {
  if (!fs.existsSync(sourceDir)) {
    fs.mkdirSync(sourceDir, { recursive: true });
    testFiles.forEach((file) => {
      fs.writeFileSync(
        path.join(sourceDir, file),
        `Content of ${path.basename(file, path.extname(file))}`,
      );
    });
  }

  console.log("Messy directories files are created .");

  if (!fs.existsSync(organizedDir)) {
    fs.mkdirSync(organizedDir, { recursive: true });
  }
  Object.keys(categories).forEach((category) => {
    const categoryPath = path.join(organizedDir, category);
    if (!fs.existsSync(categoryPath)) {
      fs.mkdirSync(categoryPath);
    }
  });
}

function getCategory(fileName) {
  const ext = path.extname(fileName).toLowerCase();
  for (const [category, extensions] of Object.entries(categories)) {
    if (extensions.includes(ext)) {
      return category;
    }
  }
  return "others";
}

function organizeFiles() {
  console.log("File organizer\n");
  console.log("source: ", sourceDir);
  console.log("Destination: ", organizedDir);
  console.log("\n" + "-".repeat(50) + "\n");
  const file = fs.readdirSync(sourceDir);
  if (file.length === 0) {
    console.log("No file to work on.");
    return;
  }
  console.log(`Found ${file.length} file to organize\n`);
  const stats = {
    total: 0,
    byCategory: [],
  };
  file.forEach((file) => {
    const sourcePath = path.join(sourceDir, file);
    const stat = fs.statSync(sourceDir);
    if (stat.isDirectory()) {
      return;
    }
    const category = getCategory(file);
    const destinationDir = path.join(organizedDir, category);
    destinationPath = path.join(destinationDir, file);
    fs.copyFileSync(sourcePath, destinationPath);
    stats.total++;
    stats.byCategory[category] = (stats.byCategory[category] || 0) + 1;
    console.log(`${file}`);
    console.log(`${category}`);
    console.log(`${stat.size}`);
  });
}

function showHelp() {
  console.log(`
    file organizer - usage:
    commands:init - create files
    organize - organize files into categories

    example: node file-organizer init 
    node file-organizer organize
    `);
}
const command = process.argv[2];
switch (command) {
  case "init": {
    initializeDirectories();
    break;
  }
  case "organize": {
    organizeFiles();
    break;
  }
  default: {
    showHelp();
    break;
  }
}
