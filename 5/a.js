import { readFileSync } from "node:fs";

const text = readFileSync("./" + process.argv[2], "utf-8")
  .split("\n")
  .filter(Boolean)[0];

const buttons = [];

text.split(/\[(.*?)\]\s*/g).forEach((token, i) => {
  if (i & 1 && token) {
    buttons.push(token);
  }
});

function operate(num, button) {
  switch (true) {
    case /^\d+$/.test(button):
      return num ? Number(`${num}${button}`) : Number(button);
    case button[0] == "*":
      return num * Number(button.slice(1));
    case button[0] == "/":
      return Math.floor(num / Number(button.slice(1)));
    case /->/.test(button):
      const [a, b] = button.split("->");
      return Number(`${num}`.replaceAll(a, b));
    case button === "oct":
      return Number(num.toString(8));
    case button === "bksp":
      return Number(`${num}`.slice(0, -1) || "0");
    default:
      throw new Error("button: " + button);
  }
}

function enumerate(buttons, num = 0, left = 3, set = new Set([0])) {
  if (left === 0) {
    return set;
  }

  for (const button of buttons) {
    const next = operate(num, button);

    set.add(next);

    enumerate(buttons, next, left - 1, set);
  }

  return set;
}

console.log([...enumerate(buttons)].reduce((a, b) => a + b, 0));
