import { readFileSync } from "node:fs";

const trees = readFileSync("./" + process.argv[2], "utf-8")
  .split("\n")
  .filter(Boolean);

let sqs = 0;

for (let y = 0; y < trees.length; y++) {
  const row = trees[y];
  for (let offset = 0; offset < trees[y].length; offset++) {
    if (row[offset] === "#") {
      const max = Math.min(trees.length - y, row.length - offset);
      for (let size = 1; size < max; size++) {
        const orow = trees[y + size];
        if (
          row[offset + size] === "#" &&
          orow[offset] === "#" &&
          orow[offset + size] === "#"
        ) {
          sqs++;
        }
      }
    }
  }
}

console.log(sqs);
