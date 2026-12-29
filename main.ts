// Last-Line Deduper: keep each line's last occurrence
import{readdirSync,readFileSync,writeFileSync,mkdirSync}from"fs";
const d=process.env.MAKEFUN_INPUT_DIR||"/input",o=process.env.MAKEFUN_OUTPUT_DIR||"/output";
const f=readdirSync(d).sort()[0];
const t=f?readFileSync(d+"/"+f,"utf8"):"";
let ls=t.split("\n");if(ls[ls.length-1]==="")ls.pop();
const last=new Map<string,number>();
for(let i=0;i<ls.length;i++)last.set(ls[i],i);
const r=ls.filter((l,i)=>last.get(l)===i);
mkdirSync(o,{recursive:true});writeFileSync(o+"/entry.txt",r.length?r.join("\n")+"\n":"");
