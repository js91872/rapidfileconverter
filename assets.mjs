import fs from 'node:fs/promises';
// Only browser modules and their public assets belong in the web root.
for (const name of ['cad.mjs','color.mjs','corel.mjs','other.mjs','style.css','favicon.svg']) {
  await fs.copyFile(name, 'dist/'+name);
}
for (const folder of ['public']) {
  try { await fs.access(folder); } catch { continue; }
  await fs.cp(folder,'dist',{recursive:true});
}
