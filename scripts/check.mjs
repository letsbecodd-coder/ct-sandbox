// 자동 검사: 자바스크립트 문법 + HTML이 가리키는 파일이 실제로 있는지
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const skip = new Set(["node_modules", ".git", ".github"]);
const files = [];
(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(e.name)) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else files.push(p);
  }
})(root);

let failed = 0;
for (const f of files.filter((f) => /\.(m?js)$/.test(f))) {
  try {
    execFileSync(process.execPath, ["--check", f], { stdio: "pipe" });
  } catch (e) {
    failed++;
    console.log(`❌ 문법 오류: ${path.relative(root, f)}\n${e.stderr}`);
  }
}
for (const f of files.filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(f, "utf8");
  for (const [, ref] of html.matchAll(/(?:src|href)="([^"#?:]+)"/g)) {
    if (!existsSync(path.resolve(path.dirname(f), ref))) {
      failed++;
      console.log(`❌ ${path.relative(root, f)}가 없는 파일을 가리켜요: ${ref}`);
    }
  }
}
console.log(failed ? `\n${failed}개 문제` : "✅ 검사 통과");
process.exit(failed ? 1 : 0);
