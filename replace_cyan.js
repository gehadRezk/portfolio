const fs = require('fs');
let css = fs.readFileSync('style.css', 'utf8');

css = css.replace(
  /--cyan-100:(.*?);--cyan-900:(.*?);/g,
  '--cyan-100: #20d761;--cyan-200: #20d761;--cyan-300: #20d761;--cyan-400: #13813a;--cyan-500: #1aac4e;--cyan-600: #18a149;--cyan-700: #13813a;--cyan-800: #0e612c;--cyan-900: #0b4b22;'
);

css = css.replace(/--cyan-100: #cffafe;--cyan-200: #a5f3fc;--cyan-300: #67e8f9;--cyan-400: #22d3ee;--cyan-500: #06b6d4;--cyan-600: #0891b2;--cyan-700: #0e7490;--cyan-800: #155e75;--cyan-900: #164e63;/g, '--cyan-100: #20d761;--cyan-200: #20d761;--cyan-300: #20d761;--cyan-400: #13813a;--cyan-500: #1aac4e;--cyan-600: #18a149;--cyan-700: #13813a;--cyan-800: #0e612c;--cyan-900: #0b4b22;');

css = css.replace(/#38bdf8/g, '#13813a');
css = css.replace(/#06b6d4/g, '#1aac4e');
css = css.replace(/rgba\(6,\s*182,\s*212/g, 'rgba(26, 172, 78');
css = css.replace(/rgba\(56,189,248/g, 'rgba(29, 194, 87');
css = css.replace(/rgba\(56,\s*189,\s*248/g, 'rgba(29, 194, 87');

fs.writeFileSync('style.css', css);
console.log('Done');
