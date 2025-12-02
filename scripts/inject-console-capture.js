const fs = require('fs');
const path = require('path');

const scriptContent = fs.readFileSync(
  path.join(__dirname, '..', 'public', 'dashboard-console-capture.js'),
  'utf-8'
);

const scriptTag = `<script>${scriptContent}</script>`;

function injectScript(htmlPath) {
  let html = fs.readFileSync(htmlPath, 'utf-8');
  
  if (html.includes('dashboard-console-capture')) {
    return;
  }
  
  html = html.replace('</head>', `${scriptTag}\n</head>`);
  fs.writeFileSync(htmlPath, html);
  console.log(`Injected console capture into ${htmlPath}`);
}

const outDir = path.join(__dirname, '..', '.next', 'server', 'app');

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      walkDir(filePath);
    } else if (file.endsWith('.html')) {
      injectScript(filePath);
    }
  });
}

if (fs.existsSync(outDir)) {
  walkDir(outDir);
  console.log('Console capture injection complete!');
} else {
  console.log('Build output directory not found. Skipping injection.');
}