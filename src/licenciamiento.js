// -----------------------------------------------------------------------------
// licenciamiento.js · panel de licenciamiento por vigencia (opcional en el tema)
//
// Lee `tema.licenciamiento` y pinta en el diálogo #licenciamiento:
//   · un selector de vigencia (botones con aria-pressed),
//   · la tabla de líneas de esa vigencia, con la marca «alternativa»,
//   · una nota con líneas, unidades y alternativas del escenario activo.
//
// Si el tema no declara `licenciamiento`, el panel no se muestra y el módulo
// no hace nada. Sin precios: solo equipo, SKU, descripción y cantidad.
// -----------------------------------------------------------------------------

const escapar = (texto) =>
  String(texto ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export class Licenciamiento {
  constructor({ tema } = {}) {
    this.datos = tema?.licenciamiento || null;
    this.dialogo = document.querySelector("#licenciamiento");
    this.abridor = document.querySelector("[data-abrir-licenciamiento]");
    if (!this.datos || !this.dialogo || !this.abridor) return;

    this.escenarios = Array.isArray(this.datos.escenarios) ? this.datos.escenarios : [];
    if (!this.escenarios.length) return;
    this.activo = this.escenarios[0].id;

    this.el = {
      titulo: this.dialogo.querySelector("#lic-titulo"),
      lead: this.dialogo.querySelector("#lic-lead"),
      rotulo: this.dialogo.querySelector("#lic-rotulo"),
      selector: this.dialogo.querySelector("#lic-selector"),
      nota: this.dialogo.querySelector("#lic-nota"),
      cuerpo: this.dialogo.querySelector("#lic-tabla tbody"),
      cerrar: this.dialogo.querySelectorAll("[data-cerrar-licenciamiento]"),
      pie: this.dialogo.querySelector("#lic-pie"),
    };

    if (this.el.titulo && this.datos.titulo) this.el.titulo.textContent = this.datos.titulo;
    if (this.el.lead && this.datos.lead) this.el.lead.textContent = this.datos.lead;
    if (this.el.rotulo && this.datos.rotulo) this.el.rotulo.textContent = this.datos.rotulo;
    if (this.el.pie && this.datos.pie) this.el.pie.textContent = this.datos.pie;

    this._eventos();
    this._pintarSelector();
    this._pintar();
  }

  _eventos() {
    this.abridor.addEventListener("click", () => this.abrir());
    this.el.cerrar.forEach((b) => b.addEventListener("click", () => this.cerrar()));
    this.dialogo.addEventListener("click", (e) => {
      if (e.target === this.dialogo) this.cerrar();
    });
    this.dialogo.addEventListener("close", () => this.abridor.focus());
  }

  abrir() {
    if (typeof this.dialogo.showModal === "function") this.dialogo.showModal();
    else this.dialogo.setAttribute("open", "");
    const boton = this.el.selector?.querySelector(`[data-vigencia="${CSS.escape(this.activo)}"]`);
    boton?.focus();
  }

  cerrar() {
    if (typeof this.dialogo.close === "function") this.dialogo.close();
    else this.dialogo.removeAttribute("open");
  }

  _pintarSelector() {
    if (!this.el.selector) return;
    this.el.selector.replaceChildren();
    for (const esc of this.escenarios) {
      const boton = document.createElement("button");
      boton.type = "button";
      boton.className = "lic-vigencia";
      boton.dataset.vigencia = esc.id;
      boton.textContent = esc.nombre || esc.id;
      boton.setAttribute("aria-pressed", String(esc.id === this.activo));
      if (esc.nota) boton.title = esc.nota;
      boton.addEventListener("click", () => {
        this.activo = esc.id;
        this.el.selector.querySelectorAll(".lic-vigencia").forEach((b) => {
          b.setAttribute("aria-pressed", String(b.dataset.vigencia === this.activo));
        });
        this._pintar();
      });
      this.el.selector.appendChild(boton);
    }
  }

  _pintar() {
    const esc = this.escenarios.find((e) => e.id === this.activo) || this.escenarios[0];
    const lineas = Array.isArray(esc.lineas) ? esc.lineas : [];
    if (!this.el.cuerpo) return;

    this.el.cuerpo.replaceChildren();
    lineas.forEach((l, i) => {
      const tr = document.createElement("tr");
      const alternativa = l.alternativa === true;
      tr.innerHTML = `
        <td class="c-num">${i + 1}</td>
        <td>${escapar(l.equipo)}${alternativa ? ' <span class="lic-alternativa">alternativa</span>' : ""}</td>
        <td><span class="lic-sku">${escapar(l.sku)}</span></td>
        <td class="lic-desc">${escapar(l.desc)}</td>
        <td class="c-cant">${Number(l.cant) || 1}</td>`;
      this.el.cuerpo.appendChild(tr);
    });

    if (this.el.nota) {
      const unidades = lineas.filter((l) => l.alternativa !== true).reduce((t, l) => t + (Number(l.cant) || 1), 0);
      const alternativas = lineas.filter((l) => l.alternativa === true).length;
      const partes = [`${lineas.length} ${lineas.length === 1 ? "línea" : "líneas"}`];
      partes.push(`${unidades} ${unidades === 1 ? "unidad" : "unidades"}`);
      if (alternativas) partes.push(`${alternativas} ${alternativas === 1 ? "alternativa" : "alternativas"} que no se suman`);
      this.el.nota.textContent = `${esc.nombre || esc.id}: ${partes.join(" · ")}.${esc.nota ? " " + esc.nota : ""}`;
    }
  }
}
