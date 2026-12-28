// Maintain the encrypted editor application with Node.js.
// Set KAMEL_EDITOR_PASSWORD in the current shell before running.
const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const password=process.env.KAMEL_EDITOR_PASSWORD;
if(!password){console.error('Set KAMEL_EDITOR_PASSWORD first.');process.exit(1);}
const bundlePath=path.join(__dirname,'editor.bundle.json');
const sourcePath=path.resolve(process.argv[3]||path.join(__dirname,'editor-source.js'));
if(process.argv[2]==='decrypt'){
  const b=JSON.parse(fs.readFileSync(bundlePath,'utf8')),salt=Buffer.from(b.salt,'base64'),iv=Buffer.from(b.iv,'base64'),all=Buffer.from(b.ciphertext,'base64');
  const key=crypto.pbkdf2Sync(password,salt,b.iterations,32,'sha256');
  const cipher=crypto.createDecipheriv('aes-256-gcm',key,iv);cipher.setAuthTag(all.subarray(-16));
  const plain=Buffer.concat([cipher.update(all.subarray(0,-16)),cipher.final()]);
  fs.writeFileSync(sourcePath,plain,{flag:'wx'});console.log('Editor source written to '+sourcePath);
}else if(process.argv[2]==='encrypt'){
  const salt=crypto.randomBytes(16),iv=crypto.randomBytes(12),iterations=600000;
  const key=crypto.pbkdf2Sync(password,salt,iterations,32,'sha256');
  const cipher=crypto.createCipheriv('aes-256-gcm',key,iv);
  const encrypted=Buffer.concat([cipher.update(fs.readFileSync(sourcePath)),cipher.final(),cipher.getAuthTag()]);
  fs.writeFileSync(bundlePath,JSON.stringify({version:1,iterations,salt:salt.toString('base64'),iv:iv.toString('base64'),ciphertext:encrypted.toString('base64')}));
  console.log('Encrypted editor bundle written.');
}else{console.error('Usage: node editor-bundle.cjs encrypt|decrypt [source-file]');process.exit(1);}
