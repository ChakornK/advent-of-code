import fs from "node:fs";

const expected = {
  input1: 0,
  puzzle: null,
};

const main = (inp, exp = null) => {
  const res = 0;

  if (exp != null && res !== exp) {
    throw new Error(`${res} !== ${exp}`);
  } else {
    return res;
  }
};

for (const file of fs.readdirSync(new URL(".", import.meta.url))) {
  if (!file.endsWith(".txt")) continue;
  const input = fs.readFileSync(new URL(file, import.meta.url), "utf-8");
  const name = file.split(".")[0];
  if (!expected[name]) continue;
  console.log(`${expected[name] == null ? "[answer] " : ""}${name}:`, main(input, expected[name]));
}
