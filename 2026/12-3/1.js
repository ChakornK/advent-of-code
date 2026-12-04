import fs from "node:fs";

const input0a = fs.readFileSync(new URL("./input0a.txt", import.meta.url), "utf-8");
const input0b = fs.readFileSync(new URL("./input0b.txt", import.meta.url), "utf-8");
const input1 = fs.readFileSync(new URL("./input1.txt", import.meta.url), "utf-8");

const main = (inp, exp = null) => {
  // grid of y,x
  const grid = inp.split("\n").map((line) => line.split(""));
  
  const checkSquare = (x, y, size) => {
    return grid[y][x] === "#" && grid[y + size - 1][x] === "#" && grid[y][x + size - 1] === "#" && grid[y + size - 1][x + size - 1] === "#";
  };

  let res = 0;
  for (let size = 2; size <= grid.length; size++) {
    for (let y = 0; y <= grid.length - size; y++) {
      for (let x = 0; x <= grid.length - size; x++) {
        if (checkSquare(x, y, size)) res++;
      }
    }
  }

  if (exp != null && res !== exp) {
    throw new Error(`${res} !== ${exp}`);
  } else {
    return res;
  }
};

console.log("Test 1:", main(input0a, 5));
console.log("Test 2:", main(input0b, 30));
console.log("Test 3:", main(input1));
