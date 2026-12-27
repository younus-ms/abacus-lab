// build.mjs — يدمج القالب والأنماط والمحرّك وكل ملفات المحطات في ملف HTML واحد.
// لا توجد اعتماديات خارجية: fs و path فقط من Node.
import fs from 'node:fs';
import path from 'node:path';

const root = path.dirname(new URL(import.meta.url).pathname);
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

// ملفات المحطات تُقرأ بالترتيب الأبجدي (b01، b02...) وهو نفس ترتيب الأرقام.
const stationDir = path.join(root, 'stations');
const files = fs.existsSync(stationDir)
  ? fs.readdirSync(stationDir).filter((f) => f.endsWith('.js')).sort()
  : [];

const stations = files.map((f) => '/* ---- ' + f + ' ---- */\n' + read('stations/' + f)).join('\n');

let html = read('template.html');
html = html.replace('/*__STYLES__*/', () => read('styles.css'));
html = html.replace('/*__CORE__*/', () => read('core.js'));
html = html.replace('/*__MATH__*/', () => read('math.js'));
html = html.replace('/*__ABACUS__*/', () => read('abacus.js'));
html = html.replace('/*__STATIONS__*/', () => stations);

fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist/Abacus-Lab.html'), html, 'utf8');
const kb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log('built dist/Abacus-Lab.html — ' + files.length + ' station files, ' + kb + ' KB');
