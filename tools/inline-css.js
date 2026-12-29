// Copies assets/tailwind.css into index.html between the tailwind markers, so index.html
// is fully styled even when the assets/ folder is missing. Run: npm run build
const fs = require('fs');
const css = fs.readFileSync('assets/tailwind.css', 'utf8').replace(/<\/style/gi, '<\\/style');
let html = fs.readFileSync('index.html', 'utf8');
const re = /<!-- tailwind:start -->[\s\S]*?<!-- tailwind:end -->/;
if (!re.test(html)) throw new Error('tailwind markers not found in index.html');
html = html.replace(re, () => `<!-- tailwind:start -->\n    <style id="tailwind-inline">${css}</style>\n    <!-- tailwind:end -->`);
fs.writeFileSync('index.html', html);
console.log('Inlined', css.length, 'bytes of CSS into index.html');
