import { readFileSync } from "node:fs";

const trees = readFileSync("./" + process.argv[2], "utf-8")
  .split("\n")
  .filter(Boolean);

let sqs = 0;

for (let y = 0; y < trees.length; y++) {
  for (let offset = 0; offset < trees[y].length; offset++) {
    const max = Math.min(trees.length - y, trees[y].length - offset);
    for (let size = 1; size < max; size++) {
      for (let shift = 0; shift < size; shift++) {
        if (
          trees[y][offset + shift] === "#" &&
          trees[y + shift][offset + size] === "#" &&
          trees[y + size][offset + size - shift] === "#" &&
          trees[y + size - shift][offset] === "#"
        ) {
          sqs++;
        }
      }
    }
  }
}

console.log(sqs);
