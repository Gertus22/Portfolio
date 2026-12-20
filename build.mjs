import {mkdir,cp,rm} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});
await mkdir('dist');
for(const path of ['index.html','404.html','styles','images','projecten','producten','robots.txt','sitemap.xml','_headers','_redirects']) await cp(path,'dist/'+path,{recursive:true});
console.log('Static site built in dist/');
