const fs = require('fs');
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/built.txt', 'cp-offline-pnpm-mono-ok');
console.log('BUILD_OK cp-offline-pnpm-mono-ok');
