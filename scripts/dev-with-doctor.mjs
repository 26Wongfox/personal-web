#!/usr/bin/env node
import { spawn } from "node:child_process";
import process from "node:process";
import { fileURLToPath } from "node:url";
const doctor=spawn(process.execPath,[fileURLToPath(new URL("./doctor.mjs",import.meta.url))],{stdio:"inherit",env:process.env});
doctor.on("exit",(code)=>{if(code!==0){console.error("\n开发服务器已停止：请先修复 Doctor 报告中的失败项。\n");process.exit(code??1)}const next=spawn("pnpm",["exec","next","dev"],{stdio:"inherit",env:process.env});next.on("exit",(nextCode)=>process.exit(nextCode??0))});
