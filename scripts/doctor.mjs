#!/usr/bin/env node
import { access, readFile } from "node:fs/promises";
import { constants } from "node:fs";
import { execFileSync } from "node:child_process";
import process from "node:process";

const strict = process.argv.includes("--strict");
const root = process.cwd();
const checks = [];
const pass = (name, detail) => checks.push({ level: "pass", name, detail });
const warn = (name, detail) => checks.push({ level: "warn", name, detail });
const fail = (name, detail) => checks.push({ level: "fail", name, detail });

function commandVersion(command, args = ["--version"]) {
  try {
    return execFileSync(command, args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
}

async function fileExists(path) {
  try { await access(path, constants.F_OK); return true; } catch { return false; }
}

function major(version) {
  const match = version?.match(/v?(\d+)/);
  return match ? Number(match[1]) : 0;
}

const nodeVersion = process.version;
if (major(nodeVersion) >= 20) pass("Node.js", `${nodeVersion}（要求 >= 20）`);
else fail("Node.js", `${nodeVersion}；请使用 Node.js 20 或更高版本`);

const pnpmVersion = commandVersion("pnpm");
if (pnpmVersion) pass("pnpm", pnpmVersion);
else fail("pnpm", "未找到 pnpm；执行 npm install --global pnpm");

const gitVersion = commandVersion("git");
if (gitVersion) pass("Git", gitVersion);
else fail("Git", "未找到 Git");

if (await fileExists(`${root}/package.json`)) pass("项目文件", "找到 package.json");
else fail("项目文件", "当前目录没有 package.json");
if (await fileExists(`${root}/node_modules`)) pass("依赖", "找到 node_modules");
else fail("依赖", "未找到 node_modules；执行 pnpm install");

const envPath = `${root}/.env.local`;
const envText = await fileExists(envPath) ? await readFile(envPath, "utf8") : "";
const envValue = (name) => envText.split(/\r?\n/).find((line) => line.startsWith(`${name}=`))?.slice(name.length + 1).trim();
const supabaseUrl = envValue("NEXT_PUBLIC_SUPABASE_URL") || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = envValue("NEXT_PUBLIC_SUPABASE_ANON_KEY") || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
if (supabaseUrl && supabaseKey) pass("环境变量", "Supabase URL 和 anon key 已配置（密钥内容未输出）");
else warn("环境变量", "缺少 Supabase URL 或 anon key；首页和 health API 可运行，登录和数据库 API 不可用");

if (supabaseUrl) {
  try {
    const response = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/`, { headers: supabaseKey ? { apikey: supabaseKey } : {}, signal: AbortSignal.timeout(5000) });
    if (response.status < 500) pass("数据库连接", `Supabase 可访问（HTTP ${response.status}）`);
    else fail("数据库连接", `Supabase 返回 HTTP ${response.status}`);
  } catch (error) {
    fail("数据库连接", `无法访问 Supabase：${error instanceof Error ? error.message : String(error)}`);
  }
} else warn("数据库连接", "跳过；未配置 NEXT_PUBLIC_SUPABASE_URL");

try {
  const output = execFileSync("lsof", ["-nP", "-iTCP:3000", "-sTCP:LISTEN"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  warn("端口 3000", `已有进程监听；开发服务器可能自动切换端口\n${output.split("\n").slice(1, 2).join("\n")}`);
} catch {
  pass("端口 3000", "当前空闲");
}

const icons = { pass: "✅", warn: "⚠️", fail: "❌" };
console.log("\nDoctor 检查结果");
for (const check of checks) console.log(`${icons[check.level]} ${check.name}: ${check.detail}`);
const failures = checks.filter((check) => check.level === "fail").length;
const warnings = checks.filter((check) => check.level === "warn").length;
console.log(`\n${failures} 个失败，${warnings} 个警告。${strict && warnings ? "严格模式会将警告视为失败。" : ""}`);
if (failures || (strict && warnings)) process.exitCode = 1;
