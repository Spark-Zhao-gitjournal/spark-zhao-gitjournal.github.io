// The download always points to the supplied PDF. These lazy-loaded previews
// let the CV dialog work in browsers that cannot display an embedded PDF.
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {existsSync, readdirSync, readFileSync, writeFileSync, unlinkSync, rmdirSync, mkdtempSync} from 'node:fs';
import {join} from 'node:path';
export function preview(pdf) {
  const hash=createHash('sha256').update(readFileSync(pdf)).digest('hex');
  const target='dist/assets/cv-preview.js';
  if(existsSync(target)&&readFileSync(target,'utf8').startsWith('// '+hash+'\n'))return;
  const dir=mkdtempSync('.cv-build-');
  try{
    execFileSync('pdftoppm',['-scale-to','1870','-png',pdf,join(dir,'page')],{stdio:'inherit',windowsHide:true});
    const pages=readdirSync(dir).filter(f=>/^page-\d+\.png$/.test(f)).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
    if(!pages.length)throw Error('No pages in PDF');
    const data=pages.map(file=>{
      const bytes=readFileSync(join(dir,file));
      return {width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20),src:'data:image/png;base64,'+bytes.toString('base64')};
    });
    writeFileSync(target,'// '+hash+'\nwindow.enzeCvPages='+JSON.stringify(data)+';\n');
  } finally {
    for(const f of readdirSync(dir))if(/^page-\d+\.png$/.test(f))unlinkSync(join(dir,f));
    rmdirSync(dir);
  }
}
