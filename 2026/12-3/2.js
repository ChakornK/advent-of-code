import fs from "node:fs";

const input0c = fs.readFileSync(new URL("./input0c.txt", import.meta.url), "utf-8");
const input0d = fs.readFileSync(new URL("./input0d.txt", import.meta.url), "utf-8");
const input1 = fs.readFileSync(new URL("./input1.txt", import.meta.url), "utf-8");

const main = (inp, exp = null) => {
  // grid of y,x
  const grid = inp.split("\n").map((line) => line.split(""));
  
  const checkSquare = (x, y, size, pointOffset) => {
    return grid[y][x + pointOffset] === "#" && grid[y + size - 1 - pointOffset][x] === "#" && grid[y + pointOffset][x + size - 1] === "#" && grid[y + size - 1][x + size - 1 - pointOffset] === "#";
  };

  let res = 0;
  for (let size = 2; size <= grid.length; size++) {
    for (let y = 0; y <= grid.length - size; y++) {
      for (let x = 0; x <= grid.length - size; x++) {
        for (let pointOffset = 0; pointOffset < size - 1; pointOffset++) {
          if (checkSquare(x, y, size, pointOffset)) res++;
        }
      }
    }
  }

  if (exp != null && res !== exp) {
    throw new Error(`${res} !== ${exp}`);
  } else {
    return res;
  }
};

console.log("Test 1:", main(input0c, 5));
console.log("Test 2:", main(input0d, 196));
console.log("Test 3:", main(input1));
