// Capturas de todos los juegos, Proyectar y Armar un juego a 1366 y 390 px (no comprueba nada).
// Uso: `npm run build`, luego `node scripts/pruebas/capturas-juegos.mjs`.
import { chromium, servir, URL_APP, CAPTURAS, LLAVE_ADULTO, sesionAdulto, simularSupabase } from './comun.mjs';
const J={plataformas:"/jugar/matematicas-0/cuadrito-arriba",contar:"/jugar/matematicas-0/cuadrito-cuantos",memoria:"/jugar/matematicas-0/cuadrito-pozo",saltar:"/jugar/matematicas-0/cuadrito-saltar",ordenar:"/jugar/matematicas-0/cuadrito-p2-numeros-2",cuento:"/jugar/espanol-0/renglon-saludos",dibrilla:"/jugar/espanol-0/renglon-saludos-2",toca:"/jugar/espanol-0/renglon-animales",silabas:"/jugar/espanol-0/renglon-p2-palmas",atrapa:"/jugar/ingles-0/postal-colors-2"};
const s=await servir(); const nav=await chromium.launch();
for (const [a,al] of [[1366,768],[390,844]]) {
 const c=await nav.newContext({viewport:{width:a,height:al},serviceWorkers:'block'}); await simularSupabase(c);
 for (const [n,r] of Object.entries(J)) { const p=await c.newPage(); await p.goto(new URL(r,URL_APP).href); await p.waitForTimeout(2500);
  const b=p.getByRole('button',{name:/^(jugar|empezar|listo|vamos)/i}).first(); if(await b.count()) {await p.screenshot({path:`${CAPTURAS}/v-${n}-${a}-0.png`}); await b.click().catch(()=>{}); await p.waitForTimeout(1500);} 
  await p.screenshot({path:`${CAPTURAS}/v-${n}-${a}.png`}); await p.close(); }
 const p=await c.newPage(); await p.goto(new URL('/proyectar?cartilla=ingles-3',URL_APP).href); await p.waitForTimeout(1200);
 for (const [n,r] of [['p-temas','/proyectar'],['p-menu','/proyectar/escuela'],['p-laminas','/proyectar/escuela/escuela-laminas'],['p-prueba','/proyectar/escuela/escuela-prueba']]) { await p.goto(new URL(r,URL_APP).href); await p.waitForTimeout(1200); await p.screenshot({path:`${CAPTURAS}/v-${n}-${a}.png`}); }
 await c.close();
 const d=await nav.newContext({viewport:{width:a,height:al},serviceWorkers:'block'}); const se=sesionAdulto('docente',{perfil:{rol:'docente',nombre:'Profe',colegio_id:'c1'}});
 await d.addInitScript(([k,v])=>localStorage.setItem(k,v),[LLAVE_ADULTO,JSON.stringify(se)]); await simularSupabase(d,(u)=>u.pathname==='/rest/v1/rpc/mi_perfil'?{json:{rol:'docente',nombre:'Profe',colegio_id:'c1',activo:true}}:null);
 const q=await d.newPage(); await q.goto(new URL('/docente/juegos/armar',URL_APP).href); await q.waitForTimeout(2500); await q.screenshot({path:`${CAPTURAS}/v-armar-${a}.png`,fullPage:true}); await d.close();
}
await nav.close(); s.kill();
