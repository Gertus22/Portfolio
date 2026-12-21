import {mkdir,cp,rm} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});
await mkdir('dist');
for(const path of ['index.html','404.html','styles','scripts','images','favicon.png','robots.txt','sitemap.xml','_headers','_redirects']) await cp(path,'dist/'+path,{recursive:true});
console.log('Approved portfolio built in dist/');
