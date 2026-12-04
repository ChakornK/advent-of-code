import fs from "node:fs";

const input0 = fs.readFileSync(
  new URL("./input0_2.txt", import.meta.url),
  "utf-8",
);
const input1 = fs.readFileSync(
  new URL("./input1.txt", import.meta.url),
  "utf-8",
);

const colorMap = {
  r: 0,
  o: 1,
  y: 2,
  g: 3,
  b: 4,
  v: 5,
};

const main = (inp, exp = null) => {
  const instr = inp.split("").sort((a, b) => {
    if (a == b) return 0;
    if (a == "r") return -1;
    if (b == "r") return 1;
    return colorMap[b] - colorMap[a]
  });
  let prev = "r";
  let res = 0;
  for (const i of instr) {
    const dist = ((colorMap[i] - colorMap[prev] + 5) % 6) + 1;
    res += dist;
    prev = i;
  }


  if (exp != null && res !== exp) {
    throw new Error(`${res} !== ${exp}`);
  } else {
    return res;
  }
};

console.log("Test 1:", main(input0, 32));
console.log("Test 2:", main(input1));
