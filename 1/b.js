import { readFileSync } from "node:fs";

const counts = readFileSync("./" + process.argv[2], "utf-8")
  .split("\n")
  .filter(Boolean)
  .reduce(
    (counts, n) => Object.assign(counts, { [n]: (counts[n] ?? 0) + 1 }),
    {},
  );

console.log(
  Object.entries(counts)
    .sort(([, a], [, b]) => b - a)
    .slice(-3)
    .reduce((p, [a]) => p * Number(a), 1),
);
