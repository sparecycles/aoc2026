import { readFileSync } from "node:fs";

const codes = readFileSync("./" + process.argv[2], "utf-8")
  .split("\n")
  .filter(Boolean)
  .map((line) => /^([roygbv]*)(?:\s+(\d+))?$/.exec(line).slice(1))
  .map(([program, answer]) => ({ program, answer: answer && Number(answer) }));

function execute(program) {
  let offset = 0;
  let distance = 0;
  const roygbv = "roygbv";
  for (let i = 0; i < program.length; i++) {
    const next = roygbv.indexOf(program[i]);
    let travel = next - offset;
    while (travel <= 0) travel += 6;
    distance += travel;
    offset = next;
  }
  return distance;
}

for (const { program, answer } of codes) {
  const result = execute(program);

  console.log(`${program.slice(0, 10)}... = ${result} (${answer})`);
}
