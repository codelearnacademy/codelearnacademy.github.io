#!/usr/bin/env python3
"""PIXEL PLAY REST API Edu — Python 3.9+ (solo biblioteca estándar).

Arrancar: python pixel_play.py
Navegador: http://localhost:8000/docs
Datos: pixel_play_resenias.db, creado junto a este script al arrancar.
Opciones: python pixel_play.py --help
Uso educativo local o red de aula controlada. Sin autenticación.
No exponer el servidor http.server directamente a Internet.
"""
import argparse
import json
import re
import sqlite3
import sys
from contextlib import contextmanager
from decimal import Decimal
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

FIELDS = ("titulo", "genero", "precio", "desarrolladora")
GENERO = re.compile(r"^[A-ZÁÉÍÓÚÑ][a-záéíóúñü]+( [a-záéíóúñü]+)*$")
MAX_ID = 2**53 - 1
SEED = [
    ("Rally Nebulosa", "Carreras", 999, "Estudio Píxel"),
    ("Castillo de Bits", "Aventura", 1499, "Lumen Games"),
    ("Órbita Pixel", "Acción", 499, "Estudio Píxel"),
    ("Bosque de Runas", "Rol", 1999, "Lumen Games"),
    ("Isla de Cristal", "Aventura", 1299, "Nube Estudio"),
    ("Puente Celeste", "Plataformas", 899, "Nube Estudio"),
    ("Circuito Aurora", "Carreras", 1599, "Motor Lunar"),
    ("Gravedad Cero", "Acción", 699, "Cometa Digital"),
    ("Laberinto Prisma", "Puzles", 0, "Estudio Píxel"),
    ("Crónicas del Alba", "Rol", 2499, "Lumen Games"),
    ("Planeta Ámbar", "Estrategia", 1799, "Cometa Digital"),
    ("Faro de Niebla", "Aventura", 1099, "Nube Estudio"),
    ("Saltos de Neón", "Plataformas", 599, "Estudio Píxel"),
    ("Ruta Magnética", "Carreras", 1199, "Motor Lunar"),
    ("Marea Estelar", "Acción", 1399, "Cometa Digital"),
    ("Jardín Modular", "Puzles", 299, "Nube Estudio"),
    ("Reino de Cobalto", "Rol", 2299, "Lumen Games"),
    ("Colonia Boreal", "Estrategia", 1899, "Cometa Digital"),
    ("Eco de las Dunas", "Aventura", 1199, "Motor Lunar"),
    ("Vértice Azul", "Plataformas", 799, "Estudio Píxel"),
    ("Velocidad Ígnea", "Carreras", 1699, "Motor Lunar"),
    ("Escuadrón Lunar", "Acción", 1499, "Cometa Digital"),
    ("Círculos de Luz", "Puzles", 399, "Nube Estudio"),
    ("Leyenda de Nácar", "Rol", 2699, "Lumen Games"),
    ("Torres del Viento", "Estrategia", 2199, "Estudio Píxel"),
    ("El Valle Oculto", "Aventura", 1499, "Nube Estudio"),
    ("Cometas Gemelos", "Plataformas", 699, "Cometa Digital"),
    ("Turbo Horizonte", "Carreras", 1299, "Motor Lunar"),
    ("Códice del Sol", "Puzles", 499, "Lumen Games"),
    ("Órbita de Piedra", "Estrategia", 1999, "Estudio Píxel"),
]
class Problem(Exception):
    def __init__(self, status, title, detail, errores=None, allow=None):
        self.status, self.title, self.detail = status, title, detail
        self.errores, self.allow = errores, allow

@contextmanager
def database(path, write=False):
    db = sqlite3.connect(path, timeout=5)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    try:
        if write:
            db.execute("BEGIN IMMEDIATE")
        yield db
        db.commit()
    except Exception:
        db.rollback()
        raise
    finally:
        db.close()

def initialize(path, reset=False):
    with database(path, True) as db:
        db.execute("""CREATE TABLE IF NOT EXISTS meta (
            clave TEXT PRIMARY KEY, valor TEXT NOT NULL)""")
        db.execute("""CREATE TABLE IF NOT EXISTS juegos (
            id INTEGER PRIMARY KEY AUTOINCREMENT, titulo TEXT NOT NULL,
            titulo_key TEXT NOT NULL UNIQUE, genero TEXT NOT NULL,
            precio_centimos INTEGER NOT NULL, desarrolladora TEXT NOT NULL)""")
        db.execute("""CREATE TABLE IF NOT EXISTS resenias (
            id INTEGER PRIMARY KEY AUTOINCREMENT, juego_id INTEGER NOT NULL
            REFERENCES juegos(id) ON DELETE CASCADE,
            autor TEXT NOT NULL, puntuacion INTEGER NOT NULL,
            comentario TEXT NOT NULL)""")
        if reset:
            db.execute("DELETE FROM resenias")
            db.execute("DELETE FROM juegos")
            db.execute("DELETE FROM sqlite_sequence WHERE name IN ('juegos','resenias')")
            db.execute("DELETE FROM meta WHERE clave='seed'")
        if not db.execute("SELECT 1 FROM meta WHERE clave='seed'").fetchone():
            db.executemany("INSERT INTO juegos(titulo,titulo_key,genero,precio_centimos,desarrolladora) VALUES(?,?,?,?,?)",
                           [(t,t.casefold(),g,p,d) for t,g,p,d in SEED])
            db.executemany("INSERT INTO resenias(juego_id,autor,puntuacion,comentario) VALUES(?,?,?,?)", [
                (1,"pixel_ana",5,"Controles divertidos."), (1,"lunar_77",4,"Buen ritmo."),
                (2,"bit_luis",5,"Una aventura original.")
            ])
            db.execute("INSERT INTO meta VALUES('seed','1')")

def juego(row):
    return {"id": row["id"], "titulo": row["titulo"], "genero": row["genero"],
            "precio": row["precio_centimos"] / 100, "desarrolladora": row["desarrolladora"]}

def resenia(row):
    return {"id": row["id"], "juegoId": row["juego_id"], "autor": row["autor"],
            "puntuacion": row["puntuacion"], "comentario": row["comentario"]}

def get_game(db, id_):
    row = db.execute("SELECT * FROM juegos WHERE id=?", (id_,)).fetchone()
    if row is None:
        raise Problem(404, "Juego no encontrado", "No existe un juego con ese identificador.")
    return row

def positive_id(raw):
    if not re.fullmatch(r"[0-9]{1,16}", raw) or not 1 <= int(raw) <= MAX_ID:
        raise Problem(400, "Identificador incorrecto", "El identificador debe ser un entero positivo seguro.")
    return int(raw)

def checks(data, fields, partial=False):
    errors = []
    normalized = {}
    def bad(field, message):
        errors.append({"campo":field, "mensaje":message})
    for key in data.keys() - set(fields):
        bad(key, "Campo no permitido.")
    for key in fields:
        if key not in data:
            if not partial:
                bad(key, "Campo obligatorio.")
            continue
        value = data[key]
        if partial and value is None:
            continue
        if key in ("titulo", "genero", "desarrolladora"):
            limit = {"titulo":80, "genero":30, "desarrolladora":60}[key]
            if not isinstance(value, str) or not value.strip() or len(value.strip()) > limit:
                bad(key, f"Texto obligatorio de hasta {limit} caracteres.")
            elif key == "genero" and not GENERO.fullmatch(value.strip()):
                bad(key, "Debe empezar por mayúscula y contener letras y espacios simples.")
            else:
                normalized[key] = value.strip()
        elif key == "precio":
            if isinstance(value, bool) or not isinstance(value, (int, Decimal)):
                bad(key, "Debe ser un número.")
            else:
                p = Decimal(value)
                if not p.is_finite() or not 0 <= p <= Decimal("99999.99") or p.as_tuple().exponent < -2:
                    bad(key, "Entre 0 y 99999.99, con un máximo de dos decimales.")
                else:
                    normalized["precio_centimos"] = int(p * 100)
    if errors:
        raise Problem(400, "Datos no válidos", "Revisa los campos indicados.", errors)
    return normalized

def check_review(data):
    errors = []
    for field in data.keys() - {"autor","puntuacion","comentario"}:
        errors.append({"campo": field, "mensaje":"Campo no permitido."})
    a, p, c = data.get("autor"), data.get("puntuacion"), data.get("comentario","")
    if not isinstance(a,str) or not re.fullmatch(r"[A-Za-z0-9_]{3,20}", a):
        errors.append({"campo":"autor","mensaje":"Entre 3 y 20 letras sin tilde, números o _."})
    if type(p) is not int or not 1 <= p <= 5:
        errors.append({"campo":"puntuacion","mensaje":"Entero entre 1 y 5."})
    if c is None:
        c = ""
    if not isinstance(c,str) or len(c)>280:
        errors.append({"campo":"comentario","mensaje":"Texto de hasta 280 caracteres."})
    if errors:
        raise Problem(400,"Datos no válidos","Revisa los campos indicados.",errors)
    return a,p,c

def openapi():
    def ref(name): return {"$ref":"#/components/schemas/"+name}
    def response(desc, schema=None):
        r={"description":desc}
        if schema is not None:
            r["content"]={"application/json":{"schema":schema}}
        return r
    def op(summary, code, schema=None, request=None, params=None, errors=()):
        d={"summary":summary,"responses":{str(code):response("Operación correcta",schema)}}
        for e in errors:
            d["responses"][str(e)]={"description":"Error de la petición","content":{"application/problem+json":{"schema":ref("ProblemDetail")}}}
        if request:
            d["requestBody"]={"required":True,"content":{"application/json":{"schema":ref(request)}}}
        if params:
            d["parameters"]=params
        if code==201:
            d["responses"]["201"]["headers"]={"Location":{"schema":{"type":"string"},"description":"URI del recurso creado"}}
        return d
    def query(name, schema):
        return {"name":name,"in":"query","required":False,"schema":schema}
    def path(name):
        return {"name":name,"in":"path","required":True,"schema":{"type":"integer","minimum":1,"maximum":MAX_ID}}
    arr=lambda name:{"type":"array","items":ref(name)}
    props={"titulo":{"type":"string","maxLength":80,"minLength":1},
           "genero":{"type":"string","maxLength":30,"pattern":GENERO.pattern},
           "precio":{"type":"number","minimum":0,"maximum":99999.99,"multipleOf":0.01},
           "desarrolladora":{"type":"string","minLength":1,"maxLength":60}}
    review={"autor":{"type":"string","pattern":"^[A-Za-z0-9_]{3,20}$"},"puntuacion":{"type":"integer","minimum":1,"maximum":5},"comentario":{"type":"string","maxLength":280}}
    idp={"type":"integer","minimum":1,"maximum":MAX_ID}
    errors=(400,404,409,415,413,500)
    return {"openapi":"3.0.3","info":{"title":"PIXEL PLAY REST API Edu","version":"1.0.0","description":"API de aula, independiente de frameworks. Requiere un entorno controlado."},
      "paths":{
        "/api/juegos":{
          "get":op("Listar juegos",200,arr("JuegoResponse"),params=[query("genero",{"type":"string"}),query("desarrolladora",{"type":"string"}),query("limite",{"type":"integer","minimum":1,"maximum":50,"default":20})],errors=(400,500)),
          "post":op("Crear juego",201,ref("JuegoResponse"),"JuegoRequest",errors=errors)},
        "/api/juegos/{id}":{
          "parameters":[path("id")],
          "get":op("Consultar juego",200,ref("JuegoResponse"),errors=(400,404,500)),
          "put":op("Sustituir juego",200,ref("JuegoResponse"),"JuegoRequest",errors=errors),
          "patch":op("Modificar género o precio",200,ref("JuegoResponse"),"CambioJuego",errors=errors),
          "delete":op("Eliminar juego",204,errors=(400,404,500))},
        "/api/juegos/{id}/resenias":{
          "parameters":[path("id")],
          "get":op("Listar reseñas",200,arr("ReseniaResponse"),errors=(400,404,500)),
          "post":op("Crear reseña",201,ref("ReseniaResponse"),"ReseniaRequest",errors=errors)},
        "/api/juegos/{id}/resenias/{reseniaId}":{
          "parameters":[path("id"),path("reseniaId")],
          "get":op("Consultar reseña",200,ref("ReseniaResponse"),errors=(400,404,500))}},
      "components":{"schemas":{
        "JuegoResponse":{"type":"object","properties":{"id":idp,**props},"required":["id",*FIELDS]},
        "JuegoRequest":{"type":"object","properties":props,"required":list(FIELDS),"additionalProperties":False},
        "CambioJuego":{"type":"object","properties":{k:{**props[k],"nullable":True} for k in ("genero","precio")},"additionalProperties":False},
        "ReseniaRequest":{"type":"object","properties":review,"required":["autor","puntuacion"],"additionalProperties":False},
        "ReseniaResponse":{"type":"object","properties":{"id":idp,"juegoId":idp,**review},"required":["id","juegoId","autor","puntuacion","comentario"]},
        "ProblemDetail":{"type":"object","properties":{"type":{"type":"string"},"title":{"type":"string"},"status":{"type":"integer"},"detail":{"type":"string"},"instance":{"type":"string"},"errores":{"type":"array","items":{"type":"object","properties":{"campo":{"type":"string"},"mensaje":{"type":"string"}}}}},"required":["title","status","detail"]}}}}

DOCS = """<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>PIXEL PLAY API · Aula</title><style>
*{box-sizing:border-box}body{margin:0;background:#f4f7fb;color:#142846;font:16px/1.5 system-ui,sans-serif}
header{background:#142846;color:white;padding:25px max(5%,calc((100% - 1050px)/2))}h1{margin:0;font-size:clamp(1.7rem,5vw,2.7rem)}main{max-width:1050px;margin:auto;padding:24px}
section{background:white;border:1px solid #d5e0eb;border-radius:12px;padding:22px;margin-bottom:20px}h2{margin-top:0}a{color:#1665b5}label{display:block;font-weight:600;margin:12px 0 4px}select,input,textarea,button{font:inherit;padding:10px;border:1px solid #a9bdcf;border-radius:6px}input,textarea{width:100%}textarea{min-height:120px;font-family:monospace}button{background:#1665b5;color:white;cursor:pointer;border:none;margin-top:12px}pre{padding:18px;background:#142846;color:#eef6ff;border-radius:8px;white-space:pre-wrap;overflow-wrap:anywhere;max-height:450px;overflow:auto}table{width:100%;border-collapse:collapse;font-size:.95rem}th,td{text-align:left;padding:9px;border-bottom:1px solid #d5e0eb}code{overflow-wrap:anywhere}.controls{display:grid;grid-template-columns:110px 1fr;gap:12px}@media(max-width:500px){.controls{grid-template-columns:1fr}}
</style><header><h1>PIXEL PLAY REST API</h1><p>Entorno de práctica · independiente del frontend</p></header><main>
<section><h2>Explora y prueba la API</h2><p>Selecciona una operación, edita la ruta y envía la petición. El resultado muestra el estado HTTP y la respuesta real.</p>
<div class="controls"><div><label for="method">Método</label><select id="method"><option>GET</option><option>POST</option><option>PUT</option><option>PATCH</option><option>DELETE</option></select></div><div><label for="path">Ruta</label><input id="path" value="/api/juegos?limite=3"></div></div>
<label for="body">Cuerpo JSON (solo POST, PUT y PATCH)</label><textarea id="body" spellcheck="false">{
  "titulo": "Juego de prueba",
  "genero": "Aventura",
  "precio": 9.99,
  "desarrolladora": "Estudio Aula"
}</textarea><button id="send">Enviar petición</button><p id="status" role="status">Listo para probar.</p><pre id="result">La respuesta aparecerá aquí.</pre></section>
<section><h2>Contrato REST</h2><p><a href="/openapi.json">Descargar OpenAPI (JSON)</a> · <a href="/api/juegos">Ver catálogo JSON</a></p><table><thead><tr><th>Método</th><th>Ruta</th><th>Resultado</th></tr></thead><tbody>
<tr><td>GET</td><td><code>/api/juegos?genero=Aventura&amp;limite=2</code></td><td>200 · lista</td></tr>
<tr><td>GET</td><td><code>/api/juegos/1</code></td><td>200 / 404</td></tr>
<tr><td>POST</td><td><code>/api/juegos</code></td><td>201 + Location</td></tr>
<tr><td>PUT</td><td><code>/api/juegos/1</code></td><td>200 · sustitución</td></tr>
<tr><td>PATCH</td><td><code>/api/juegos/1</code></td><td>200 · género/precio</td></tr>
<tr><td>DELETE</td><td><code>/api/juegos/1</code></td><td>204 · sin cuerpo</td></tr>
<tr><td>GET / POST</td><td><code>/api/juegos/1/resenias</code></td><td>200 / 201</td></tr>
<tr><td>GET</td><td><code>/api/juegos/1/resenias/1</code></td><td>200 / 404</td></tr></tbody></table>
<p>Usa juegos creados para la práctica antes de editar o borrar. Los cambios se guardan en SQLite. El servidor no tiene autenticación.</p></section>
</main><script>
const byId=id=>document.getElementById(id);
byId('send').addEventListener('click',async()=>{
 const method=byId('method').value,path=byId('path').value.trim(),status=byId('status'),output=byId('result'),button=byId('send');
 if(!path.startsWith('/api/')||path.startsWith('//')){status.textContent='Introduce una ruta /api/ del servidor.';return}
 if(method==='DELETE'&&!confirm('¿Eliminar este recurso?'))return;
 const options={method};
 if(['POST','PUT','PATCH'].includes(method)){
  try{JSON.parse(byId('body').value)}catch{status.textContent='JSON incorrecto.';return}
  options.headers={'Content-Type':'application/json'};options.body=byId('body').value;
 }
 button.disabled=true;status.textContent='Enviando…';
 try{
  const response=await fetch(path,options);
  const location=response.headers.get('Location');
  status.textContent='HTTP '+response.status+(location?' · Location: '+location:'');
  const text=await response.text();
  try{output.textContent=JSON.stringify(JSON.parse(text),null,2)}catch{output.textContent=text||'(Sin cuerpo)'}
 }catch(error){status.textContent='Error de red';output.textContent=String(error)}
 finally{button.disabled=false}
});
</script></html>"""

class API(BaseHTTPRequestHandler):
    server_version = "PixelPlayEdu/1.0"
    sys_version = ""
    def setup(self):
        super().setup()
        self.connection.settimeout(15)
    def allowed_origin(self, origin):
        return origin in self.server.origins or bool(re.fullmatch(r"https?://(?:localhost|127\.0\.0\.1|\[::1\])(?::[0-9]{1,5})?",origin or ""))
    def send_data(self,status,body=None,content_type="application/json; charset=utf-8",headers=None):
        if body is None:
            raw=b""
        elif isinstance(body,bytes):
            raw=body
        else:
            raw=json.dumps(body,ensure_ascii=False,allow_nan=False).encode("utf-8")
        self.send_response(status)
        if body is not None: self.send_header("Content-Type",content_type)
        self.send_header("Content-Length",str(len(raw)))
        self.send_header("Cache-Control","no-store")
        self.send_header("X-Content-Type-Options","nosniff")
        self.send_header("Vary","Origin")
        self.send_header("Connection","close")
        origin=self.headers.get("Origin")
        if self.allowed_origin(origin):
            self.send_header("Access-Control-Allow-Origin",origin)
            self.send_header("Access-Control-Expose-Headers","Location")
        for key,val in (headers or {}).items(): self.send_header(key,val)
        self.end_headers()
        if self.command != "HEAD" and raw: self.wfile.write(raw)
        self.close_connection=True
    def send_problem(self,p):
        data={"type":"about:blank","title":p.title,"status":p.status,"detail":p.detail,"instance":urlsplit(self.path).path}
        if p.errores is not None: data["errores"]=p.errores
        self.send_data(p.status,data,"application/problem+json; charset=utf-8",{"Allow":p.allow} if p.allow else None)
    def payload(self):
        if self.headers.get_content_type()!="application/json":
            raise Problem(415,"Formato no admitido","Usa Content-Type: application/json.")
        try: length=int(self.headers.get("Content-Length",""))
        except ValueError: raise Problem(400,"Petición incorrecta","Content-Length no válido.")
        if not 0 < length <= 65536:
            raise Problem(413 if length>65536 else 400,"Cuerpo incorrecto","El cuerpo JSON debe tener entre 1 y 65536 bytes.")
        def invalid_constant(value): raise ValueError(value)
        try:
            d=json.loads(self.rfile.read(length).decode("utf-8"),parse_float=Decimal,parse_constant=invalid_constant)
        except (ValueError,UnicodeError,RecursionError):
            raise Problem(400,"JSON incorrecto","El cuerpo no es un JSON válido.")
        if not isinstance(d,dict):
            raise Problem(400,"Formato incorrecto","Se esperaba un objeto JSON.")
        return d
    def do_OPTIONS(self):
        origin=self.headers.get("Origin")
        if origin and not self.allowed_origin(origin):
            self.send_problem(Problem(403,"Origen no permitido","Configura --cors-origin en el servidor."))
            return
        self.send_data(204,headers={"Allow":"GET, POST, PUT, PATCH, DELETE, OPTIONS","Access-Control-Allow-Methods":"GET, POST, PUT, PATCH, DELETE, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Access-Control-Max-Age":"600"})
    def dispatch(self):
        try:
            self.route()
        except Problem as p:
            self.send_problem(p)
        except sqlite3.IntegrityError:
            self.send_problem(Problem(409,"Conflicto","Ya existe un juego con ese título o se incumple una restricción de datos."))
        except (BrokenPipeError,ConnectionResetError):
            pass
        except Exception as e:
            print("Error interno:",repr(e),file=sys.stderr)
            try: self.send_problem(Problem(500,"Error interno","No se pudo completar la operación."))
            except (BrokenPipeError,ConnectionResetError): pass
    def route(self):
        url=urlsplit(self.path)
        path=url.path.rstrip("/") or "/"
        method=self.command
        if url.scheme or url.netloc:
            raise Problem(400,"Petición incorrecta","Usa una ruta relativa al servidor.")
        # CORS no sustituye autenticación. La página remota necesita un origen autorizado.
        origin=self.headers.get("Origin")
        if origin and not self.allowed_origin(origin):
            raise Problem(403,"Origen no permitido","Configura --cors-origin para ese frontend.")
        if method=="GET":
            if path in ("/","/docs"):
                return self.send_data(200,DOCS.encode(),"text/html; charset=utf-8")
            if path=="/openapi.json": return self.send_data(200,openapi())
            if path=="/health": return self.send_data(200,{"status":"ok"})
        collection=path=="/api/juegos"
        game_match=re.fullmatch(r"/api/juegos/([^/]+)",path)
        reviews_match=re.fullmatch(r"/api/juegos/([^/]+)/resenias(?:/([^/]+))?",path)
        if not collection and not game_match and not reviews_match:
            raise Problem(404,"Recurso no encontrado","La ruta no existe.")
        allow=("GET, POST" if collection else "GET, PUT, PATCH, DELETE" if game_match else "GET" if reviews_match.group(2) else "GET, POST")
        if method not in allow.split(", "):
            raise Problem(405,"Método no permitido","La operación no existe para esta ruta.",allow=allow+", OPTIONS")
        dbpath=self.server.dbpath
        if collection:
            if method=="GET":
                query=parse_qs(url.query,keep_blank_values=True)
                def param(k,default):
                    vals=query.get(k,[default])
                    if len(vals)!=1: raise Problem(400,"Consulta incorrecta","No repitas los parámetros.")
                    return vals[0]
                limite=param("limite","20")
                if not re.fullmatch(r"[0-9]{1,2}",limite) or not 1<=int(limite)<=50:
                    raise Problem(400,"Límite incorrecto","limite debe estar entre 1 y 50.")
                g=param("genero","").strip().casefold();d=param("desarrolladora","").strip().casefold()
                with database(dbpath) as db:
                    rows=db.execute("SELECT * FROM juegos ORDER BY id").fetchall()
                    result=[juego(r) for r in rows if (not g or r["genero"].casefold()==g) and (not d or r["desarrolladora"].casefold()==d)]
                return self.send_data(200,result[:int(limite)])
            data=checks(self.payload(),FIELDS)
            with database(dbpath,True) as db:
                cur=db.execute("INSERT INTO juegos(titulo,titulo_key,genero,precio_centimos,desarrolladora) VALUES(?,?,?,?,?)",
                    (data["titulo"],data["titulo"].casefold(),data["genero"],data["precio_centimos"],data["desarrolladora"]))
                result=juego(get_game(db,cur.lastrowid))
            return self.send_data(201,result,headers={"Location":f"/api/juegos/{result['id']}"})
        if game_match:
            id_=positive_id(game_match.group(1))
            if method=="GET":
                with database(dbpath) as db: result=juego(get_game(db,id_))
                return self.send_data(200,result)
            if method=="DELETE":
                with database(dbpath,True) as db:
                    get_game(db,id_)
                    db.execute("DELETE FROM juegos WHERE id=?",(id_,))
                return self.send_data(204)
            data=checks(self.payload(),FIELDS if method=="PUT" else ("genero","precio"),partial=method=="PATCH")
            with database(dbpath,True) as db:
                row=get_game(db,id_)
                t=data.get("titulo",row["titulo"]);g=data.get("genero",row["genero"])
                p=data.get("precio_centimos",row["precio_centimos"]);d=data.get("desarrolladora",row["desarrolladora"])
                db.execute("UPDATE juegos SET titulo=?,titulo_key=?,genero=?,precio_centimos=?,desarrolladora=? WHERE id=?",(t,t.casefold(),g,p,d,id_))
                result=juego(get_game(db,id_))
            return self.send_data(200,result)
        id_=positive_id(reviews_match.group(1))
        if method=="GET":
            with database(dbpath) as db:
                get_game(db,id_)
                if reviews_match.group(2):
                    rid=positive_id(reviews_match.group(2))
                    row=db.execute("SELECT * FROM resenias WHERE juego_id=? AND id=?",(id_,rid)).fetchone()
                    if not row: raise Problem(404,"Reseña no encontrada","La reseña no existe para ese juego.")
                    result=resenia(row)
                else:
                    result=[resenia(r) for r in db.execute("SELECT * FROM resenias WHERE juego_id=? ORDER BY id",(id_,))]
            return self.send_data(200,result)
        a,p,c=check_review(self.payload())
        with database(dbpath,True) as db:
            get_game(db,id_)
            cur=db.execute("INSERT INTO resenias(juego_id,autor,puntuacion,comentario) VALUES(?,?,?,?)",(id_,a,p,c))
            result=resenia(db.execute("SELECT * FROM resenias WHERE id=?",(cur.lastrowid,)).fetchone())
        return self.send_data(201,result,headers={"Location":f"/api/juegos/{id_}/resenias/{result['id']}"})
    do_GET=do_POST=do_PUT=do_PATCH=do_DELETE=do_HEAD=dispatch

def main():
    parser=argparse.ArgumentParser(description=__doc__,formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--host",default="127.0.0.1",help="Dirección de escucha. Por defecto solo acceso local.")
    parser.add_argument("--port",default=8000,type=int)
    parser.add_argument("--db",type=Path,default=Path(__file__).resolve().with_name("pixel_play_resenias.db"))
    parser.add_argument("--cors-origin",action="append",default=[],help="Origen adicional exacto; se puede repetir.")
    parser.add_argument("--reset",action="store_true",help="BORRA los cambios de esta base y restaura los datos iniciales antes de arrancar.")
    args=parser.parse_args()
    if not 1<=args.port<=65535: parser.error("Puerto fuera de rango.")
    for origin in args.cors_origin:
        parsed=urlsplit(origin)
        if parsed.scheme not in ("http","https") or not parsed.netloc or parsed.path or parsed.query or parsed.fragment or parsed.username:
            parser.error("--cors-origin requiere un origen HTTP(S) exacto, sin ruta final.")
    args.db.parent.mkdir(parents=True,exist_ok=True)
    initialize(args.db,args.reset)
    if args.reset: print("Base de datos restaurada:",args.db)
    server=ThreadingHTTPServer((args.host,args.port),API)
    server.dbpath=args.db;server.origins=set(args.cors_origin)
    address="localhost" if args.host=="127.0.0.1" else args.host
    print(f"PIXEL PLAY API · http://{address}:{args.port}/docs",flush=True)
    print(f"SQLite: {args.db} · Control+C para detener.",flush=True)
    if args.host!="127.0.0.1": print("AVISO: red controlada de aula; no exponer a Internet. Sin autenticación.",flush=True)
    try: server.serve_forever()
    except KeyboardInterrupt: print("\nAPI detenida.")
    finally: server.server_close()
if __name__=="__main__":
    main()
