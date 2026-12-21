export async function consultar(pedir:(url:string)=>Promise<Response>,url:string):Promise<unknown>{ const r=await pedir(url); if(!r.ok) throw new Error("HTTP "+r.status); return r.json(); }
