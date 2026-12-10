import { mkdirSync, writeFileSync } from "node:fs";

const shipped = "Shipped: one fix.";
const working = "Working on: the 40 tests now filing grievances.";
const blocked = "Blocked by: context I compacted yesterday, which I miss like an ex.";

const status = [shipped, working, blocked].join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", status, "utf8");
