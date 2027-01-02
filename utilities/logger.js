import fs from "fs";

function log(level, message) 
{
  const time = new Date().toISOString().replace("T", " ").substring(0, 19);
  const line = `[${time}] [${level}] ${message}`;

  console.log(line);
  fs.appendFileSync("ecommerce.log", line + "\n");
}

export const logger = 
{
  info: (msg) => log("INFO", msg),
  pass: (msg) => log("PASS", msg),
  warn: (msg) => log("WARN", msg),
  error: (msg) => log("ERROR", msg),
  separator: () => 
  {
    const line = "********** ========== ********** ========== **********";
    console.log(line);
    fs.appendFileSync("ecommerce.log", line + "\n");
    
  },
};