// Throws if the code is not a valid module. Runs nothing.
import { execFileSync } from "node:child_process";
export const check = (code) => execFileSync(process.execPath, ["--check", "--input-type=module", "-"], { input: code, stdio: ["pipe", "ignore", "pipe"] });
