import {mkdir,cp,rm} from 'node:fs/promises';
// The contact-card branch is a staging-only branch; prevent Cloudflare preview deployment.
if (process.env.WORKERS_CI_BRANCH === 'feature/contact-qr') throw new Error('Publicatie bewust geblokkeerd voor deze conceptbranch.');
await rm('dist',{recursive:true,force:true});
await mkdir('dist');
await mkdir('dist/projecten');
for(const path of ['index.html','contact.html','contact.vcf','mijn-werk.html','projecten/boerengezelligheid.html','projecten/noobcore.html','404.html','styles','scripts','images','favicon.png','robots.txt','sitemap.xml','_headers','_redirects']) await cp(path,'dist/'+path,{recursive:true});
console.log('Approved portfolio built in dist/');
