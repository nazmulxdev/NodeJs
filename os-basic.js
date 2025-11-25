// Os module
const os = require("os");
console.log("System info \n");

console.log("___".repeat(100) + "\n");

console.log("Platform Details");
console.log("Platform : ", os.platform());

console.log("Architecture : ", os.arch());
console.log("Operating system type : ", os.type());
console.log("Os Release Date : ", os.release());
console.log("Os version : ", os.release());

console.log("Hostname : ", os.hostname());

console.log("\nCpu Information  ");

console.log("Cpu model : ", os.cpus()[0].model);

console.log("Cpu core : ", os.cpus().length);

console.log("Cpu speed : ", os.cpus()[0].speed);

const totalMemory = os.totalmem();

function calcMemory(bytes) {
  return (bytes / 1024 ** 3).toFixed(2) + "GB";
}

console.log("Total Memory : ", calcMemory(totalMemory));

const freeMem = os.freemem();

console.log("Free Memory : ", calcMemory(freeMem));

function clcTimeInHrs(second) {
  return (second / 3600).toFixed(2) + "Hours";
}

const upTime = os.uptime();

const days = Math.floor(upTime / 86400);
const hours = Math.floor((upTime % 86400) / 3600);
const minutes = Math.floor((upTime % 3600) / 60);
console.log("Uptime : ", `${days} Days ${hours} Hours ${minutes} Minutes`);
