(function () {
  var n = document.getElementById("f-nombre"),
    s = document.getElementById("f-servicio"),
    m = document.getElementById("f-msg"),
    a = document.getElementById("wa-send");
  // El formulario solo existe en el inicio
  if (a) {
    function build() {
      var nombre = n.value.trim();
      var t =
        "Hola, " +
        (nombre ? "soy " + nombre + ". " : "") +
        "me interesa: " +
        s.value +
        "." +
        (m.value.trim() ? " " + m.value.trim() : "") +
        " Los contacté desde su sitio web.";
      a.href = "https://wa.me/50372804942?text=" + encodeURIComponent(t);
    }
    [n, s, m].forEach(function (el) {
      el.addEventListener("input", build);
      el.addEventListener("change", build);
    });
    document.getElementById("wa-form").addEventListener("submit", function (e) {
      e.preventDefault();
    });
    build();
  }
  var b = document.getElementById("burger"),
    d = document.getElementById("drop");
  function set(o) {
    d.classList.toggle("open", o);
    b.setAttribute("aria-expanded", o ? "true" : "false");
    b.querySelector("use").setAttribute("href", o ? "#i-x" : "#i-menu");
  }
  b.addEventListener("click", function () {
    set(!d.classList.contains("open"));
  });
  d.addEventListener("click", function (e) {
    if (e.target.tagName === "A") set(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") set(false);
  });
  // Si la persona pidió menos movimiento, el video queda en la imagen fija
  var v = document.querySelector(".svc-video");
  if (v && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    v.removeAttribute("autoplay");
    v.pause();
  }
})();
