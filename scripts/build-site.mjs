import { cp, mkdir, rm } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);
await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
await cp("src", "dist", { recursive: true });
await cp("public", "dist", { recursive: true });
await execFileAsync(process.execPath, ["scripts/build-data.mjs"]);
console.log("Built website in dist/.");
