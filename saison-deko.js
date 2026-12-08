/* FRYDENT: Weihnachtsschmuck links neben dem Inhalt.
   Die Kugeln hängen an der Unterkante der Kopfzeile wie an einer Decke.
   Das Wackeln beim Überfahren der seitlichen Leiste bleibt.
   Nur vom 1. Dezember bis 6. Januar, nur auf breiten Bildschirmen.
   Test ausserhalb des Zeitraums: Adresse mit ?saison=advent aufrufen. */
(function () {
  var MUETZE = true; /* Weihnachtsmütze auf dem Logo: true = an */
  var KUGELN = false; /* Kugeln links (Desktop) und an der unteren Leiste (Handy): true = an */
  function aktiv() {
    var q = new URLSearchParams(location.search).get("saison");
    if (q) return q === "advent";
    var d = new Date(), m = d.getMonth() + 1, t = d.getDate();
    return m === 12 || (m === 1 && t <= 6);
  }
  function stern(cx, cy, r, farbe) {
    var p = [];
    for (var i = 0; i < 8; i++) {
      var w = Math.PI / 4 * i - Math.PI / 2, rr = i % 2 ? r * 0.38 : r;
      p.push((cx + rr * Math.cos(w)).toFixed(2) + "," + (cy + rr * Math.sin(w)).toFixed(2));
    }
    return '<polygon points="' + p.join(" ") + '" fill="' + farbe + '"/>';
  }
  function kugel(farbe, dunkel) {
    var G = "#E2C26A";
    return '<rect x="-3.2" y="-13" width="6.4" height="4.2" rx="1" fill="#C4A44E"/>' +
      '<circle r="10" fill="' + farbe + '"/>' +
      '<path d="M-10,0 A10,10 0 0 0 10,0 A10,4 0 0 1 -10,0Z" fill="' + dunkel + '" opacity=".35"/>' +
      '<path d="M-9.6,-2.6 Q0,-1 9.6,-2.6" fill="none" stroke="' + G + '" stroke-width=".7"/>' +
      '<path d="M-9.6,2.6 Q0,4.2 9.6,2.6" fill="none" stroke="' + G + '" stroke-width=".7"/>' +
      stern(0, .8, 2.6, G) + stern(-5.6, .6, 1.5, G) + stern(5.6, .6, 1.5, G) +
      '<ellipse cx="-4" cy="-5" rx="2.6" ry="1.6" fill="#FFFFFF" opacity=".45" transform="rotate(-30,-4,-5)"/>';
  }
  function bau() {
    var leiste = document.querySelector(".sidebar");
    if (!leiste || document.getElementById("fd-deko")) return;
    var kugeln = [
      { x: 12, l: 60, f: "#C8352B", dk: "#7a1d17", d: 0 },
      { x: 28, l: 150, f: "#2C4170", dk: "#141f38", d: .3 },
      { x: 44, l: 95, f: "#D9A93A", dk: "#8a6514", d: .55 },
      { x: 60, l: 205, f: "#2E6B47", dk: "#163624", d: .15 },
      { x: 76, l: 120, f: "#C8352B", dk: "#7a1d17", d: .45 },
      { x: 90, l: 40, f: "#2C4170", dk: "#141f38", d: .7 }
    ];
    var svg = '<svg width="150" height="330" viewBox="0 0 100 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">';
    kugeln.forEach(function (k) {
      var y0 = 3 + 12 * (1 - Math.pow((k.x - 50) / 50, 2));
      var yk = y0 + k.l;
      svg += '<g class="fd-kugel" style="transform-origin:' + k.x + 'px ' + y0.toFixed(1) + 'px;animation-delay:' + k.d + 's">' +
        '<line x1="' + k.x + '" y1="' + y0.toFixed(1) + '" x2="' + k.x + '" y2="' + (yk - 12).toFixed(1) + '" stroke="#C9A24A" stroke-width="1"/>' +
        '<g transform="translate(' + k.x + ',' + (yk + 3).toFixed(1) + ') scale(1.3)">' + kugel(k.f, k.dk) + '</g></g>';
    });
    svg += '<path d="M0,3 Q50,27 100,3" fill="none" stroke="#2E5A3C" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M0,3 Q50,27 100,3" fill="none" stroke="#3F7A52" stroke-width="2" stroke-dasharray="2 3" stroke-linecap="round"/>' +
      '<circle cx="20" cy="10.5" r="1.8" fill="#E2C26A"/><circle cx="36" cy="13.6" r="1.8" fill="#C8352B"/><circle cx="52" cy="14.9" r="1.8" fill="#E2C26A"/>' +
      '<circle cx="68" cy="14.1" r="1.8" fill="#C8352B"/><circle cx="84" cy="11" r="1.8" fill="#E2C26A"/></svg>';
    var css = document.createElement("style");
    css.textContent =
      "#fd-deko{position:fixed;left:40px;top:64px;width:150px;height:330px;pointer-events:none;z-index:89;transform-origin:top center;transition:opacity .3s}" +
      "#fd-deko svg{overflow:visible;display:block}" +
      ".fd-kugel{animation:fdSchw 3.2s ease-in-out 3}" +
      "#fd-deko.wackeln .fd-kugel{animation:fdSchw 2.4s ease-in-out infinite}" +
      "@keyframes fdSchw{0%,100%{transform:rotate(0)}25%{transform:rotate(5deg)}75%{transform:rotate(-5deg)}}" +
      "@media (max-width:1060px){#fd-deko{display:none}}" +
      "@media (prefers-reduced-motion:reduce){.fd-kugel,#fd-deko.wackeln .fd-kugel{animation:none}}";
    document.head.appendChild(css);
    var box = document.createElement("div");
    box.id = "fd-deko";
    box.innerHTML = svg;
    document.body.appendChild(box);
    leiste.addEventListener("mouseenter", function () { box.classList.add("wackeln"); });
    leiste.addEventListener("mouseleave", function () { box.classList.remove("wackeln"); });
    /* Aufhängung an der Unterkante von Kopfzeile bzw. Sprachleiste */
    var kopf = document.querySelector("header"), sprachen = document.querySelector(".lang-bar");
    function lage() {
      var oben = 0;
      if (kopf) oben = Math.max(oben, kopf.getBoundingClientRect().bottom);
      if (sprachen) oben = Math.max(oben, sprachen.getBoundingClientRect().bottom);
      oben = Math.max(0, Math.round(oben));
      box.style.top = oben + "px";
      /* links neben dem Inhalt, mit Abstand zur Spalte */
      var inhalt = document.querySelector("main");
      var links = inhalt ? inhalt.getBoundingClientRect().left : 300;
      box.style.left = Math.max(16, Math.round((links - 150) * 0.4)) + "px";
      var frei = window.innerHeight - oben - 20;
      var f = Math.max(0.5, Math.min(1, frei / 330));
      box.style.transform = "scale(" + f.toFixed(3) + ")";
      box.style.opacity = links < 190 ? "0" : "1";
    }
    lage();
    window.addEventListener("scroll", lage, { passive: true });
    window.addEventListener("resize", lage);
  }

  /* Handy: Girlande an der Oberkante der unteren Leiste (Anrufen, Termin, E-Mail, Anfahrt),
     kleine Kugeln hängen in den Lücken zwischen den Symbolen */
  function mobilDeko() {
    var bar = document.querySelector(".mobile-bar");
    if (!bar || document.getElementById("fd-deko-m")) return;
    var d = document.createElement("div");
    d.id = "fd-deko-m";
    d.setAttribute("aria-hidden", "true");
    bar.appendChild(d);
    if (getComputedStyle(bar).position === "static") bar.style.position = "relative";
    var farben = [["#C8352B", "#7a1d17"], ["#D9A93A", "#8a6514"], ["#2E6B47", "#163624"], ["#2C4170", "#141f38"]];
    function zeichne() {
      var b = bar.getBoundingClientRect();
      if (!b.width || getComputedStyle(bar).display === "none") { d.innerHTML = ""; return; }
      var items = [].filter.call(bar.children, function (c) { return c !== d && c.getBoundingClientRect().width > 0; });
      var w = Math.round(b.width), svg = '<svg width="' + w + '" height="34" viewBox="0 0 ' + w + ' 34" xmlns="http://www.w3.org/2000/svg">';
      var pfad = "M0,2";
      for (var x = 0; x < w; x += 40) pfad += " Q" + (x + 20) + ",9 " + (x + 40) + ",2";
      for (var i = 0; i < items.length - 1; i++) {
        var r1 = items[i].getBoundingClientRect(), r2 = items[i + 1].getBoundingClientRect();
        var gx = Math.round((r1.right + r2.left) / 2 - b.left), l = [10, 16, 12][i % 3], f = farben[i % farben.length];
        svg += '<g class="fd-kugel" style="transform-origin:' + gx + 'px 4px;animation-delay:' + (i * .3) + 's">' +
          '<line x1="' + gx + '" y1="4" x2="' + gx + '" y2="' + (4 + l) + '" stroke="#C9A24A" stroke-width="1"/>' +
          '<g transform="translate(' + gx + ',' + (4 + l + 9) + ') scale(.72)">' + kugel(f[0], f[1]) + '</g></g>';
      }
      svg += '<path d="' + pfad + '" fill="none" stroke="#2E5A3C" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="' + pfad + '" fill="none" stroke="#3F7A52" stroke-width="1.3" stroke-dasharray="2 3"/></svg>';
      d.innerHTML = svg;
    }
    var css = document.createElement("style");
    css.textContent = "#fd-deko-m{position:absolute;left:0;top:-3px;pointer-events:none;z-index:2;line-height:0}" +
      "#fd-deko-m svg{display:block;overflow:visible}";
    document.head.appendChild(css);
    zeichne();
    window.addEventListener("resize", zeichne);
  }

  /* Weihnachtsmütze auf dem Initial des Logos (alle Bildschirmgrößen) */
  function muetze() {
    var logo = document.querySelector("header .logo-img") || document.querySelector("header img");
    if (!logo || document.getElementById("fd-muetze")) return;
    var a = logo.parentNode;
    if (getComputedStyle(a).position === "static") a.style.position = "relative";
    var m = document.createElement("span");
    m.id = "fd-muetze";
    m.setAttribute("aria-hidden", "true");
    m.innerHTML = '<img src="/img/muetze.png" alt="" style="display:block;width:100%;height:auto">';
    var h = logo.getBoundingClientRect().height || 32;
    /* Lage relativ zum Monogramm FD (Höhe des Logos = Höhe des Monogramms) */
    var lt = logo.getBoundingClientRect().top;
    var oben = Math.max(-h * 0.43, -lt - 1);
    m.style.cssText = "position:absolute;pointer-events:none;z-index:2;width:" + (h * 1.36).toFixed(1) + "px;left:" +
      (-h * 0.48).toFixed(1) + "px;top:" + oben.toFixed(1) + "px;transform:rotate(-9deg) scaleY(.88);transform-origin:55% 70%";
    a.appendChild(m);
  }
  if (!aktiv()) return;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { if (KUGELN) { bau(); mobilDeko(); } if (MUETZE) muetze(); });
  else { if (KUGELN) { bau(); mobilDeko(); } if (MUETZE) muetze(); }
})();
