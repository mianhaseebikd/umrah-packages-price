import { Client } from "basic-ftp";
import { existsSync } from "fs";
import { join } from "path";

const host = process.env.FTP_HOST;
const user = process.env.FTP_USER;
const password = process.env.FTP_PASSWORD;
const localDir = process.env.FTP_LOCAL_DIR || join(process.cwd(), "out");
const remoteDir = process.env.FTP_REMOTE_DIR || "/";

if (!host || !user || !password) {
  console.error("Missing FTP_HOST, FTP_USER or FTP_PASSWORD");
  process.exit(1);
}

if (!existsSync(localDir)) {
  console.error(`Local dir not found: ${localDir}. Run npm run build:ftp first.`);
  process.exit(1);
}

const client = new Client(60000);
client.ftp.verbose = false;

try {
  await client.access({
    host,
    user,
    password,
    secure: false,
  });
  console.log(`Connected to ${host}`);
  if (remoteDir && remoteDir !== "/") {
    await client.ensureDir(remoteDir);
    await client.cd(remoteDir);
  }
  console.log(`Uploading ${localDir} -> ${await client.pwd()}`);
  await client.uploadFromDir(localDir);
  console.log("FTP deploy complete");
} catch (error) {
  console.error("FTP deploy failed:", error.message || error);
  process.exitCode = 1;
} finally {
  client.close();
}
