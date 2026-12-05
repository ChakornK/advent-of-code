import fs from "node:fs";

const expected = {
  input1: 16,
  puzzle: false,
};

const check = (code, line) => {
  const chars = line.split("");
  for (const i in chars) {
    if (chars[i] !== "?" && code[i % code.length] !== chars[i]) return false;
  }
  return true;
};

const solve = (line) => {
  for (let x = 1; x <= line.length; x++) {
    const modPos = line
      .split("")
      .map((e, i) => [e, i % x])
      .filter((e) => e[0] !== "?");
    if (modPos.length === 0) return 1;
    if (modPos.some((p) => modPos.find((p2) => p[1] === p2[1] && p[0] !== p2[0]))) continue;
    const seq = modPos.reduce(
      (s, p) => ((s[p[1]] = p[0]), s),
      Array.from({ length: x }, () => "r"),
    );
    if (check(seq.join(""), line)) {
      return x;
    }
  }
};

const main = (inp, exp = null) => {
  const res = inp
    .split("\n")
    .map((line) => solve(line))
    .reduce((a, b) => a + b);

  if (exp !== false && res !== exp) {
    throw new Error(`${res} !== ${exp}`);
  } else {
    return res;
  }
};

for (const file of fs.readdirSync(new URL(".", import.meta.url))) {
  if (!file.endsWith(".txt")) continue;
  const input = fs.readFileSync(new URL(file, import.meta.url), "utf-8");
  const name = file.split(".")[0];
  if (!expected[name] && typeof expected[name] != "boolean") continue;
  console.log(`${expected[name] === false ? "[answer] " : ""}${name}:`, main(input, expected[name]));
}
