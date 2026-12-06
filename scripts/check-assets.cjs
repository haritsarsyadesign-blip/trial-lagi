const fs=require('fs'); fs.writeFileSync('src/assets.js',`export const USE_PHOTOS = ${fs.existsSync('public/runway-sheet.png')};\n`);
