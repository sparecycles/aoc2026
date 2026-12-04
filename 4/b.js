import { readFileSync } from "node:fs";

const barcodes = [
  readFileSync("./" + process.argv[2], "utf-8")
    .split("\n")
    .filter(Boolean)
    .join(""),
];

function cost(/**@type{string}*/ code) {
  outer: for (let cost = 1; cost <= code.length; cost++) {
    const pattern = [];
    for (let i = 0, pi = 0; i < code.length; i++, pi++) {
      if (pi == cost) pi = 0;
      const c = code[i];
      if (c !== "?" && c !== (pattern[pi] ??= c)) {
        continue outer;
      }
    }

    /*for (let pi = 0; pi < cost; pi++) {
      pattern[pi] ??= "?";
    }

    console.log(`(${cost}) ${code}=${pattern.join("")}`);
    */
    return cost;
  }
  throw new Error("impossible:" + code);
}

console.log(barcodes.reduce((a, v) => a + cost(v), 0));
