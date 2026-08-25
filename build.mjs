#!/usr/bin/env node
/**
 * 把 index.html 压成一份可直接部署的单文件。
 *
 *   node build.mjs [源文件] [输出文件]      默认 index.html -> dist/index.html
 *   node build.mjs --plain                  只压缩、不混淆变量名（出问题时用它排查）
 *   node build.mjs --keep-console           保留 console.*
 *
 * 做的事：
 *   HTML  折叠空白、删掉全部 <!-- 注释 -->、去掉冗余属性
 *   CSS   <style> 交给 clean-css，删注释与空白（不动类名，Tailwind 运行时要按类名生成样式）
 *   JS    <script> 交给 terser，删注释、压缩、把局部与顶层变量名混掉
 *
 * 不做的事：不改任何 class 名、不动 id、不重命名对象属性 —— 这三样一动，
 * Tailwind CDN 和 getElementById 就全废了。
 */
import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import { gzipSync, brotliCompressSync, constants as zlibConst } from 'node:zlib';
import path from 'node:path';
import { minify } from 'html-minifier-terser';

const argv = process.argv.slice(2);
const flags = new Set(argv.filter(a => a.startsWith('--')));
const args = argv.filter(a => !a.startsWith('--'));

const SRC = args[0] || 'index.html';
const OUT = args[1] || path.join('dist', 'index.html');
const MANGLE = !flags.has('--plain');
const DROP_CONSOLE = !flags.has('--keep-console');

const kb = n => (n / 1024).toFixed(1) + ' KB';
const pct = (a, b) => (100 - (b / a) * 100).toFixed(1) + '%';
const bytes = s => Buffer.byteLength(s, 'utf8');

// 把内联的 <style> / <script> 抠出来量一下大小，好在日志里分段对比
const chunk = (html, tag) => {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'g');
  let n = 0;
  for (const m of html.matchAll(re)) n += bytes(m[1]);
  return n;
};

const src = await readFile(SRC, 'utf8');

const out = await minify(src, {
  // ---- HTML ----
  collapseWhitespace: true,
  conservativeCollapse: false,
  collapseInlineTagWhitespace: false,   // 中文段落里 <br> 前后的空白交给浏览器，别过度合并
  removeComments: true,
  removeEmptyAttributes: true,
  removeRedundantAttributes: true,
  removeScriptTypeAttributes: true,
  removeStyleLinkTypeAttributes: true,
  collapseBooleanAttributes: true,
  removeAttributeQuotes: false,         // Tailwind 的 text-[13px] 这类值带方括号，去引号有风险
  sortAttributes: true,
  sortClassName: false,                 // 类名顺序会影响同权重样式的覆盖关系，不排
  useShortDoctype: true,
  decodeEntities: false,

  // ---- CSS ----
  minifyCSS: {
    level: { 1: { specialComments: 0 } } // level 1 足够：删注释空白、压缩颜色数值；不做跨规则合并
  },

  // ---- JS ----
  minifyJS: {
    ecma: 2020,
    compress: {
      passes: 2,
      drop_debugger: true,
      drop_console: DROP_CONSOLE,
      booleans_as_integers: false
    },
    mangle: MANGLE ? { toplevel: true } : false,
    format: { comments: false, ascii_only: false }
  }
});

// 把 public/ 里所有文件原样复制到 dist/
const PUBLIC = 'public';
try {
  await cp(PUBLIC, 'dist', { recursive: true });
  console.log(`public/ -> dist/  已复制`);
} catch {
  // public 目录不存在则跳过
}

await mkdir(path.dirname(OUT), { recursive: true });
await writeFile(OUT, out, 'utf8');

const a = bytes(src), b = bytes(out);
const gz = gzipSync(out, { level: 9 }).length;
const br = brotliCompressSync(out, {
  params: { [zlibConst.BROTLI_PARAM_QUALITY]: 11 }
}).length;

const rows = [
  ['整体', a, b],
  ['其中 <style>', chunk(src, 'style'), chunk(out, 'style')],
  ['其中 <script>', chunk(src, 'script'), chunk(out, 'script')]
];

console.log(`\n${SRC}  ->  ${OUT}`);
for (const [name, from, to] of rows) {
  console.log(`  ${name.padEnd(14)} ${kb(from).padStart(9)}  ->  ${kb(to).padStart(9)}   省 ${pct(from, to)}`);
}
console.log(`  gzip 后        ${kb(gz).padStart(9)}`);
console.log(`  brotli 后      ${kb(br).padStart(9)}`);
console.log(`  变量名混淆     ${MANGLE ? '开' : '关（--plain）'}`);
console.log(`  console        ${DROP_CONSOLE ? '已删' : '保留（--keep-console）'}`);
console.log('\n提示：配置（bookList / NOTE_LIST / CONFIG）改源文件，改完重新跑一次。\n');

// 兜底自检：注释和明显的源码痕迹不该留在产物里
const leftovers = [
  ['HTML 注释', /<!--(?!\[if)/.test(out)],
  ['CSS 注释', /\/\*/.test(out.replace(/<script[\s\S]*?<\/script>/g, ''))],
  ['行注释', /\n\s*\/\//.test(out)]
];
const bad = leftovers.filter(([, hit]) => hit).map(([name]) => name);
if (bad.length) {
  console.error('注意：产物里还留着 ' + bad.join('、'));
  process.exitCode = 1;
}
