// Copia i file web dalla radice del repo in app/www
const fs=require('fs'),path=require('path');
fs.rmSync('www',{recursive:true,force:true});fs.mkdirSync('www');
for(const f of ['index.html','lame.min.js','manifest.json','icon-192.png','icon-512.png'])fs.copyFileSync(path.join('..',f),path.join('www',f));
