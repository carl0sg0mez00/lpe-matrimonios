const digest='5bff222558dfd5b938daee122651003e051cf5122b314157d2b4db2f9213b877';
const form=document.querySelector('#pin-form'), input=document.querySelector('#pin'), error=document.querySelector('#pin-error'), login=document.querySelector('#login'), catalog=document.querySelector('#catalog'), results=document.querySelector('#folders'), dialog=document.querySelector('#admin-dialog');
let epoch=0;
const el=(tag,txt,cls)=>{const x=document.createElement(tag);if(txt)x.textContent=txt;if(cls)x.className=cls;return x;};
async function loadFolders(){
 const request=++epoch;
 results.replaceChildren(el('p','Consultando carpetas…','muted'));
 try{
 const response=await fetch('https://api.github.com/repos/carl0sg0mez00/lpe-matrimonios/git/trees/main?recursive=1',{cache:'no-store',headers:{Accept:'application/vnd.github+json'}});
 if(!response.ok)throw Error('No disponible');
 const data=await response.json();if(!Array.isArray(data.tree)||data.truncated)throw Error('Listado incompleto');
 if(request!==epoch)return;
 const dirs=data.tree.filter(x=>x.type==='tree').map(x=>x.path);
 const pages=new Set(data.tree.filter(x=>x.type==='blob'&&x.path.endsWith('/index.html')).map(x=>x.path.slice(0,-11)));
 const paths=dirs.filter(p=>!p.includes('/')||pages.has(p)).sort((a,b)=>a.localeCompare(b,'es'));
 results.replaceChildren();
 if(!paths.length){results.append(el('p','Todavía no hay carpetas ni aplicaciones publicadas. Aparecerán aquí al crearlas.','muted'));return;}
 for(const path of paths){
 const card=el('article','','folder-card'), title=path.split('/').at(-1).replace(/[-_]/g,' ');
 card.append(el('h3',title),el('p',path,'muted'));
 const actions=el('div','','actions');
 if(pages.has(path)){
 const url=new URL(path.split('/').map(encodeURIComponent).join('/')+'/',document.baseURI).href;
 const link=el('a','Abrir aplicación','action');link.href=url;link.target='_blank';link.rel='noopener';actions.append(link);
 const copy=el('button','Copiar enlace','secondary');copy.type='button';copy.onclick=async()=>{try{await navigator.clipboard.writeText(url);copy.textContent='Copiado';}catch{window.prompt('Copia el enlace:',url);}};actions.append(copy);
 }else card.append(el('p','Carpeta sin página de inicio.','muted'));
 const repo=el('a','Ver carpeta en GitHub','repo-link');repo.href='https://github.com/carl0sg0mez00/lpe-matrimonios/tree/main/'+path.split('/').map(encodeURIComponent).join('/');repo.target='_blank';repo.rel='noopener';actions.append(repo);card.append(actions);results.append(card);
 }
 }catch{if(request!==epoch)return;results.replaceChildren(el('p','No pudimos consultar el catálogo. Puedes reintentar o consultar el repositorio.','muted'));const a=el('a','Abrir repositorio','repo-link');a.href='https://github.com/carl0sg0mez00/lpe-matrimonios';a.target='_blank';a.rel='noopener';results.append(a);}
}
function reset(){epoch++;input.value='';error.textContent='';login.hidden=false;catalog.hidden=true;results.replaceChildren();}
form.addEventListener('submit',async e=>{e.preventDefault();error.textContent='';const attempt=input.value.trim();try{const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('lpe-catalog-v1:'+attempt));const hex=Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');if(!dialog.open)return;if(hex!==digest){error.textContent='PIN incorrecto.';input.value='';input.focus();return;}input.value='';login.hidden=true;catalog.hidden=false;document.querySelector('#refresh').focus();loadFolders();}catch{error.textContent='No se pudo validar el PIN. Abre la página mediante HTTPS.';}});
document.querySelector('#refresh').addEventListener('click',loadFolders);
dialog.addEventListener('close',reset);
document.querySelector('#close-admin').addEventListener('click',()=>dialog.close());
export function openCatalog(){reset();dialog.showModal();input.focus();}
