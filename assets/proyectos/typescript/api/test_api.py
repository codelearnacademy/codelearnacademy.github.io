import os, subprocess, sys, json, time, urllib.request, urllib.error, tempfile
from pathlib import Path
import socket
with socket.socket() as sock:
    sock.bind(("127.0.0.1",0)); port=sock.getsockname()[1]
base=f"http://127.0.0.1:{port}"
with tempfile.TemporaryDirectory(dir=Path.cwd()) as temp:
    temp=Path(temp)
    db=temp/"testing.db"
    command=[sys.executable,str(Path(__file__).with_name("pixel_play.py").resolve()),"--port",str(port),"--db",str(db)]
    def start():
        process=subprocess.Popen(command,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
        for _ in range(50):
            try:
                if req("GET","/health")[0]==200:return process
            except OSError:time.sleep(.08)
        process.terminate();process.wait();raise RuntimeError("API did not start")
    def req(method,path,data=None,headers=None):
        h=dict(headers or {})
        if data is not None:
            h.setdefault("Content-Type","application/json")
            data=json.dumps(data).encode()
        r=urllib.request.Request(base+path,data=data,headers=h,method=method)
        try: f=urllib.request.urlopen(r,timeout=4)
        except urllib.error.HTTPError as e: f=e
        with f:
            raw=f.read()
            val=json.loads(raw) if raw and "json" in f.headers.get("Content-Type","") else raw
            return f.status,val,f.headers
    def expect(code,method,path,data=None,headers=None):
        s,v,h=req(method,path,data,headers)
        assert s==code,(method,path,s,v)
        print(f"OK {method:7} {path:38} {s}")
        return v,h
    p=start()
    try:
        v,_=expect(200,"GET","/api/juegos?limite=50");assert len(v)==30
        v,_=expect(200,"GET","/api/juegos?genero=aventura&limite=2");assert len(v)==2 and all(r["genero"]=="Aventura" for r in v)
        expect(400,"GET","/api/juegos?limite=51")
        expect(200,"GET","/api/juegos/1")
        expect(404,"GET","/api/juegos/999999")
        expect(400,"GET","/api/juegos/-5")
        v,_=expect(200,"GET","/docs");assert b"Explora y prueba" in v
        v,_=expect(200,"GET","/openapi.json");assert v["openapi"]=="3.0.3"
        game={"titulo":"Prueba educativa","genero":"Aventura","precio":9.99,"desarrolladora":"Laboratorio"}
        v,h=expect(201,"POST","/api/juegos",game,{"Origin":"http://localhost:5173"}); path=h["Location"];assert h["Access-Control-Allow-Origin"]=="http://localhost:5173"
        expect(409,"POST","/api/juegos",game)
        v,_=expect(400,"POST","/api/juegos",{**game,"precio":-2});assert v["errores"][0]["campo"]=="precio"
        expect(415,"POST","/api/juegos",game,{"Content-Type":"text/plain"})
        expect(405,"DELETE","/api/juegos")
        v,_=expect(200,"PATCH",path,{"precio":0});assert v["titulo"]==game["titulo"] and v["precio"]==0
        expect(400,"PATCH",path,{"titulo":"No permitido"})
        v,_=expect(200,"PUT",path,{**game,"titulo":"Prueba editada"});assert v["titulo"]=="Prueba editada"
        expect(200,"GET",path+"/resenias")
        v,h=expect(201,"POST",path+"/resenias",{"autor":"alumno_1","puntuacion":5,"comentario":"Está bien"});rpath=h["Location"]
        expect(200,"GET",rpath)
        expect(400,"POST",path+"/resenias",{"autor":"@","puntuacion":6})
        v,h=expect(204,"OPTIONS",path,headers={"Origin":"http://localhost:5173"});assert h["Access-Control-Allow-Origin"]=="http://localhost:5173"
        expect(403,"GET","/api/juegos",headers={"Origin":"https://unknown.example"})
    finally:
        p.terminate();p.wait()
    p=start()
    try:
        v,_=expect(200,"GET",path);assert v["titulo"]=="Prueba editada"
        v,_=expect(204,"DELETE",path);assert v==b""
        expect(404,"GET",path)
        expect(404,"GET",rpath)
    finally:
        p.terminate();p.wait()
print("TODAS LAS PRUEBAS SUPERADAS")
