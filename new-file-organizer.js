const fs = require("fs");
const path = require("path");

const sourceDir = path.join(__dirname, "output", "all-files");

const organizedDir = path.join(__dirname, "output", "organized-file");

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
        `Content of  ${path.basename(file, path.extname(file))}`,
      );
    });
  }
  console.log("Source directory and file created successfully.");
  if (!fs.existsSync(organizedDir)) {
    fs.mkdirSync(organizedDir, { recursive: true });
    Object.keys(categories).forEach((category) => {
      const categoryPath = path.join(organizedDir, category);
      if (!fs.existsSync(categoryPath)) {
        fs.mkdirSync(categoryPath, { recursive: true });
      }
    });
  }
  console.log("Organized directory and file created successfully.");
}

// function for get category from the category list to organized file from all files folder

function getCategory(fileName) {
  const extName = path.extname(fileName).toLowerCase();
  for (const [directory, category] of Object.entries(categories)) {
    if (category.includes(extName)) {
      return directory;
    }
  }
  return "others";
}

function organizer() {
  console.log("File organizing\n");
  console.log("Source :", sourceDir);
  console.log("Organize :", organizedDir);
  console.log("\n" + "_".repeat(50) + "\n");
  const files = fs.readdirSync(sourceDir);
  if (files.length === 0) {
    console.log("Source directory is empty.");
    return;
  }
  console.log(
    `Total ${files.length} file found to organize from the source directory.`,
  );
  const stats = {
    totalFile: 0,
    byCategory: [],
  };

  files.forEach((file) => {
    const sourcePath = path.join(sourceDir, file);
    const stat = fs.statSync(sourcePath);
    if (stat.isDirectory()) {
      return;
    }
    const category = getCategory(file);
    const destinationDir = path.join(organizedDir, category);
    const categoryPath = path.join(destinationDir, file);
    fs.copyFileSync(sourcePath, categoryPath);
    stats.totalFile++;
    stats.byCategory[category] = (stats.byCategory[category] || 0) + 1;
    console.log(file);
    console.log(stat.size);
  });
}

function showHelp() {
  console.log(`
        initialization - command : init \n

        organize file - command : organize \n

        `);
}

switch (process.argv[2]) {
  case "init":
    initializeDirectories();
    break;
  case "organize":
    organizer();
    break;
  default:
    showHelp();
    break;
}
