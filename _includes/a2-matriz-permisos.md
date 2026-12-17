| Operación | Sin token | JUGADOR | ADMIN |
|---|---|---|---|
| Swagger UI y `/v3/api-docs` | Público | Público | Público |
| `POST /api/auth/login` (credenciales válidas) | 200 | 200 | 200 |
| `GET /api/juegos`, `GET /api/juegos/{id}` y reseñas | 401 | 200 | 200 |
| `POST /api/juegos/{id}/resenas` (perfil `jpa`) | 401 | 201 | 201 |
| `POST /api/juegos` | 401 | 403 | 201 |
| `PUT /api/juegos/{id}` | 401 | 403 | 200 |
| `DELETE /api/juegos/{id}` | 401 | 403 | 204 |
| Cualquier otra ruta o método | 401 | 403 | 403 |

Los códigos de éxito suponen datos válidos y recursos existentes; si no, tras superar la seguridad, se obtiene 400 o 404. Las reseñas solo existen con el perfil `jpa`.
