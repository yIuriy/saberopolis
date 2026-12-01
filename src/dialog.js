// Diálogos próprios do app (substituem alert/confirm/prompt do navegador, que mostram
// "localhost diz" e não seguem o visual do app). Todos devolvem Promise.

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function open({ title = "", message = "", input = null, ok = "OK", cancel = null, danger = false }) {
  return new Promise((resolve) => {
    const prev = document.activeElement;
    const wrap = document.createElement("div");
    wrap.className = "dlg-wrap";
    wrap.innerHTML = `
      <div class="dlg" role="dialog" aria-modal="true">
        ${title ? `<h3>${esc(title)}</h3>` : ""}
        ${message ? `<p>${esc(message).replace(/\n/g, "<br>")}</p>` : ""}
        ${input !== null ? `<input class="dlg-input" value="${esc(input)}" />` : ""}
        <div class="dlg-actions">
          ${cancel ? `<button class="dlg-cancel">${esc(cancel)}</button>` : ""}
          <button class="primary dlg-ok ${danger ? "danger" : ""}">${esc(ok)}</button>
        </div>
      </div>`;
    document.body.appendChild(wrap);
    const field = wrap.querySelector(".dlg-input");
    const done = (okd) => {
      document.removeEventListener("keydown", onKey, true);
      wrap.remove();
      prev?.focus?.();
      resolve({ ok: okd, value: field ? field.value : null });
    };
    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); done(false); }
      else if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); done(true); }
    };
    document.addEventListener("keydown", onKey, true);
    wrap.querySelector(".dlg-ok").addEventListener("click", () => done(true));
    wrap.querySelector(".dlg-cancel")?.addEventListener("click", () => done(false));
    wrap.addEventListener("mousedown", (e) => e.target === wrap && cancel && done(false));
    (field || wrap.querySelector(".dlg-ok")).focus();
    field?.select();
  });
}

/** Aviso com um botão. */
export const alertBox = (message, title = "") => open({ title, message }).then(() => undefined);

/** Pergunta sim/não. Resolve true se confirmou. */
export const confirmBox = (message, { title = "", ok = "Confirmar", cancel = "Cancelar", danger = false } = {}) =>
  open({ title, message, ok, cancel, danger }).then((r) => r.ok);

/** Pede um texto. Resolve com o texto, ou null se cancelou. */
export const promptBox = (message, value = "", { title = "", ok = "Salvar" } = {}) =>
  open({ title, message, input: value, ok, cancel: "Cancelar" }).then((r) => (r.ok ? r.value : null));
