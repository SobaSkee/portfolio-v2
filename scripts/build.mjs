import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
fs.rmSync('dist',{recursive:true,force:true});
fs.cpSync('site','dist',{recursive:true});
for(const script of ['scripts/build-content.mjs','scripts/build-blog.mjs'])execFileSync(process.execPath,[script],{stdio:'inherit'});
fs.writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\n');
console.log('Production site built in dist/.');
