// Chequeo liviano de WebGL, separado de la escena 3D para no cargar Three.js si no hace falta.

/** true si el navegador puede dibujar WebGL. */
export function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    // Liberamos el contexto de prueba: los navegadores limitan cuántos puede haber
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}
