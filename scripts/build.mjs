// Runs "next build". OneDrive can briefly lock files it is syncing, so retry when that happens.
import { spawnSync } from "node:child_process";
import { setTimeout as wait } from "node:timers/promises";

for (let attempt = 1; ; attempt++) {
  const run = spawnSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], { encoding: "utf8" });
  const output = `${run.stdout}${run.stderr}`;
  process.stdout.write(output);
  if (run.status === 0) break;
  if (attempt === 5 || !/EPERM|EBUSY/.test(output)) process.exit(run.status || 1);
  console.log(`\nA file was locked, probably by OneDrive. Trying again (${attempt + 1} of 5)...\n`);
  await wait(4000);
}
