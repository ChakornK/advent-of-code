import fs from "node:fs";

const input0 = fs.readFileSync(new URL("./input0.txt", import.meta.url), "utf-8");
const input1 = fs.readFileSync(new URL("./input1.txt", import.meta.url), "utf-8");

const main = (inp, exp = null) => {
  const buckets = [];
  const record = (n) => {
    const i = buckets.findIndex((b) => b.has(n));
    if (i !== -1) {
      buckets[i].delete(n);
    }
    if (!buckets[i + 1]) buckets.push(new Set());
    buckets[i + 1].add(n);
  };
  for (const line of inp.split("\n")) {
    const n = +line;
    record(n);
  }

  const mode = []
  for (let i = buckets.length - 1; i >= 0 && mode.length < 3; i--) {
    mode.push(...[...buckets[i]]);
  }
  const res = mode.reduce((a, b) => a * b);

  if (exp != null && res !== exp) {
    throw new Error(`${res} !== ${exp}`);
  } else {
    return res;
  }
};

console.log("Test 1:", main(input0, 186276));
console.log("Test 2:", main(input1));
