/*
 * CodeLearn Academy · casillas de progreso (común a todas las rutas).
 * Guarda en el navegador qué casillas ha marcado el alumno en cada página.
 * Sin almacenamiento disponible, las casillas funcionan pero no se recuerdan.
 */
(function () {
  "use strict";

  function clave(id) {
    return "cla-progreso:" + window.location.pathname + ":" + id;
  }
  function leer(id) {
    try { return window.localStorage.getItem(clave(id)) === "1"; } catch (e) { return false; }
  }
  function guardar(id, valor) {
    try { window.localStorage.setItem(clave(id), valor ? "1" : "0"); } catch (e) { /* sin almacenamiento */ }
  }

  function actualizar(grupo) {
    var casillas = document.querySelectorAll('input[data-progreso][data-grupo="' + grupo + '"]');
    var hechas = 0;
    casillas.forEach(function (c) { if (c.checked) { hechas++; } });
    document.querySelectorAll('[data-progreso-para="' + grupo + '"]').forEach(function (barra) {
      var total = casillas.length;
      var completo = total > 0 && hechas === total;
      barra.hidden = false;
      barra.classList.toggle("is-complete", completo);
      var texto = barra.querySelector(".cla-progress-text");
      var relleno = barra.querySelector(".cla-progress-fill");
      if (texto) { texto.textContent = completo ? "Completado: " + hechas + " de " + total : "Llevas " + hechas + " de " + total; }
      if (relleno) { relleno.style.width = (total ? (100 * hechas / total) : 0) + "%"; }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var grupos = {};
    document.querySelectorAll("input[data-progreso]").forEach(function (casilla) {
      var id = casilla.getAttribute("data-progreso");
      var grupo = casilla.getAttribute("data-grupo") || "general";
      grupos[grupo] = true;
      casilla.checked = leer(id);
      casilla.addEventListener("change", function () {
        guardar(id, casilla.checked);
        actualizar(grupo);
      });
    });
    Object.keys(grupos).forEach(actualizar);
  });
})();
