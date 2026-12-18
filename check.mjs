import assert from 'node:assert/strict';
import { readFileSync,statSync } from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {Script} from 'node:vm';

process.chdir(fileURLToPath(new URL('./dist/',import.meta.url)));
const read=n=>readFileSync(n,'utf8');
const p=JSON.parse(read('../profile.json'));
for(const file of ['site.js','wave.js','assets/cv-preview.js'])new Script(read(file),{filename:file});
const html=read('index.html');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(ids.length,new Set(ids).size,'IDs must be unique');
for(const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)){
  const value=match[1];
  if(value.startsWith('#'))assert.ok(ids.includes(value.slice(1)),value);
  else if(value.startsWith('https:')||value.startsWith('mailto:'))new URL(value);
  else assert.ok(statSync(value).size>0,value);
}
for(const match of html.matchAll(/\baria-(?:controls|labelledby)="([^"]+)"/g))assert.ok(ids.includes(match[1]),match[1]);
for(const file of ['style.css','assets/mark.svg','sitemap.xml','robots.txt',p.portrait])assert.ok(statSync(file).size>0,file);
assert.ok(!/GPA|tel:|\+852\s|\+86\s|@gmail\.com/i.test(html),'Please keep phone, GPA and personal email off the homepage');
assert.ok(!html.includes('undefined'));
for(const key of ['github','linkedin','department','advisor','email','cv','portrait'])assert.ok(html.includes(p[key]),key);
const pdf=readFileSync(p.cv);
assert.equal(pdf.subarray(0,5).toString(),'%PDF-');
const hash=createHash('sha256').update(pdf).digest('hex');
const preview=read('assets/cv-preview.js');
assert.ok(preview.startsWith('// '+hash+'\nwindow.enzeCvPages='));
const data=JSON.parse(preview.slice(preview.indexOf('=[')+1).trim().slice(0,-1));
assert.ok(data.length>0&&data.every(x=>x.src.startsWith('data:image/png;base64,iVBOR')&&x.width&&x.height));
console.log('Passed: JS, assets, internal links, profile, privacy, CV ('+data.length+' pages), SHA-256 '+hash);
