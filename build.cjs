const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const context=vm.createContext({URL,Date,console});context.window=context;
for(const f of ['site-data.js','render.js','pages.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),context,{filename:f});
for(const [f,content] of Object.entries(context.KamelPages.generated(context.KAMEL_SITE)))fs.writeFileSync(path.join(__dirname,f),content);
console.log('Website pages generated.');
