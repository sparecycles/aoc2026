import { readFileSync } from "node:fs";

const codes = readFileSync("./" + process.argv[2], "utf-8")
  .split("\n")
  .filter(Boolean)
  .map((line) => /^([roygbv]*)(?:\s+(\d+))?$/.exec(line).slice(1))
  .map(([program, answer]) => ({ program, answer: answer && Number(answer) }));

function longest(program) {
  let offset = 0;
  let distance = 0;
  const roygbv = "roygbv";
  const oygbvr = "oygbvr";

  const longest = program
    .split("")
    .sort((a, b) => oygbvr.indexOf(b) - oygbvr.indexOf(a))
    .join("");

  console.log(program, longest);

  for (let i = 0; i < longest.length; i++) {
    const next = roygbv.indexOf(longest[i]);
    let travel = next - offset;
    while (travel <= 0) travel += 6;
    distance += travel;
    offset = next;
  }

  return distance;
}

for (const { program, answer } of codes) {
  const result = longest(program);

  console.log(`${program.slice(0, 10)}... = ${result} (${answer})`);
}
