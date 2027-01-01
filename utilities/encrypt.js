import crypto from "crypto";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

const algorithm = "aes-256-cbc";
const key = crypto.scryptSync(process.env.CRYPTO_SECRET, process.env.CRYPTO_SALT, 32);

export function encrypt(text) 
{
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    let encrypted = cipher.update(text, "utf8", "hex");
    encrypted += cipher.final("hex");
    return `${iv.toString("hex")}:${encrypted}`;
}

export function generateAndSaveCredentials() 
{
    const randomEmail = `qatest_${Date.now()}@gmail.com`;
    const randomPassword = `QaTest@${Math.floor(1000 + Math.random() * 9000)}`;

    const encryptedEmail = encrypt(randomEmail);
    const encryptedPassword = encrypt(randomPassword);

    // Update .env only if it exists (local machine)
    if (fs.existsSync(".env")) {
        let envContent = fs.readFileSync(".env", "utf-8");
        envContent = envContent.replace(/^USEREMAIL=.*/m, `USEREMAIL=${encryptedEmail}`);
        envContent = envContent.replace(/^USERPASSWORD=.*/m, `USERPASSWORD=${encryptedPassword}`);
        fs.writeFileSync(".env", envContent, "utf-8");
        console.log("Generated & encrypted credentials saved to .env");
    } else {
        console.log("No .env file found — using in-memory environment variables (CI/CD mode)");
    }

    // Always set in memory for the current run
    process.env.USEREMAIL = encryptedEmail;
    process.env.USERPASSWORD = encryptedPassword;

    return { email: randomEmail, password: randomPassword };
}