import fs from "node:fs";

const input0 = fs.readFileSync(new URL("./input0.txt", import.meta.url), "utf-8");
const input1 = fs.readFileSync(new URL("./input1.txt", import.meta.url), "utf-8");

const main = (inp, exp = null) => {
  const freqs = {};
  for (const line of inp.split("\n")) {
    const n = +line;
    freqs[n] = (freqs[n] || 0) + 1;
  }

  const mode = Object.entries(freqs).sort((a, b) => a[1] - b[1]).slice(0, 3).map(([n]) => +n);
  const res = mode.reduce((a, b) => a * b);

  if (exp != null && res !== exp) {
    throw new Error(`${res} !== ${exp}`);
  } else {
    return res;
  }
};

console.log("Test 1:", main(input0, 193050));
console.log("Test 2:", main(input1));
