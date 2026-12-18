// Package the generated static site as a single local HTML preview.
import {readFileSync,writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';

const target=resolve(process.argv[2] || 'Enze-Zhao.html');
process.chdir(fileURLToPath(new URL('./dist/',import.meta.url)));
const load=name=>readFileSync(name,'utf8');
const embed=(name,type)=>'data:'+type+';base64,'+readFileSync(name).toString('base64');
const settings=JSON.parse(load('../profile.json'));
const css=load('style.css').replace(/url\("(assets\/[^"]+\.woff2)"\)/g,(_,name)=>'url("'+embed(name,'font/woff2')+'")');
const js=`
const original=Uint8Array.from(atob('${readFileSync(settings.cv).toString('base64')}'),ch=>ch.charCodeAt(0));
const cvUrl=URL.createObjectURL(new Blob([original],{type:'application/pdf'}));
document.querySelectorAll('a[data-original-pdf]').forEach(el=>el.href=cvUrl);
${load('assets/cv-preview.js')}
${load('site.js')}
${load('wave.js')}
`;
const html=load('index.html')
  .replace(/<link rel="preload"[^>]*>/g,'')
  .replace('href="assets/mark.svg"','href="'+embed('assets/mark.svg','image/svg+xml')+'"')
  .replace('src="'+settings.portrait+'"','src="'+embed(settings.portrait,'image/webp')+'"')
  .replaceAll('href="'+settings.cv+'"','href="#cv" data-original-pdf')
  .replace('<link href="style.css" rel="stylesheet">',()=>'<style>'+css+'</style>')
  .replace(/<script src="(site|wave)\.js" defer><\/script>/g,'')
  .replace('</body>',()=>'<script>'+js.replaceAll('</script','<\\/script')+'</script></body>');
writeFileSync(target,html);
console.log(target);
