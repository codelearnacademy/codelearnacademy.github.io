# API REST PIXEL PLAY - laboratorio local

Requiere Python 3.9 o posterior. No hay que instalar dependencias.

    python pixel_play.py

Abre http://localhost:8000/docs o http://localhost:8000/openapi.json.
Si el puerto está ocupado: `python pixel_play.py --port 8001`.

La base SQLite se crea junto al script como pixel_play_resenias.db. Para una
base independiente de prueba: `python pixel_play.py --db test.db`.
No uses --reset si deseas conservar los cambios.
Por defecto escucha solo en 127.0.0.1. No está pensada para uso público:
no incorpora autenticación, HTTPS ni protecciones de producción.

Endpoints: GET/POST /api/juegos, GET/PUT/PATCH/DELETE /api/juegos/{id},
GET/POST /api/juegos/{id}/resenias y GET /api/juegos/{id}/resenias/{reseniaId}.
La ruta resenias es la convención deliberada de esta edición. La versión
anterior y sus ficheros de base de datos no se modifican.

Comprobación docente: `python test_api.py`.
