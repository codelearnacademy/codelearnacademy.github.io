export class ApiError extends Error {
  constructor(public readonly status: number) {
    super("HTTP " + status);
    this.name = "ApiError";
  }
}
type Transporte = (input: string, init?: RequestInit) => Promise<Response>;
type Decodificar<T> = (dato: unknown) => T;
export function crearCliente(base: string, transporte: Transporte = fetch) {
  const origen = new URL(base).origin;
  return async function httpClient<T>(
    endpoint: string,
    decodificar: Decodificar<T>,
    opciones: RequestInit = {},
    token?: string
  ): Promise<T> {
    const url = new URL(endpoint, base);
    if (url.origin !== origen) throw new Error("Origen no permitido");
    const headers = new Headers(opciones.headers);
    headers.set("Accept", "application/json");
    if (token) headers.set("Authorization", "Bearer " + token);
    const respuesta = await transporte(url.toString(), { ...opciones, headers });
    if (!respuesta.ok) throw new ApiError(respuesta.status);
    const dato: unknown = respuesta.status === 204 ? undefined : await respuesta.json();
    return decodificar(dato);
  };
}
export function sinContenido(dato: unknown): void {
  if (dato !== undefined) throw new Error("Se esperaba 204");
}
