(() => {
  const el = (tag, css, text) => Object.assign(document.createElement(tag), { textContent: text || "" }, { style: css });
  const sid = Math.random().toString(36).slice(2);
  const open = el("button", "position:fixed;right:16px;bottom:16px;z-index:50", "Tanya SMASH");
  const box = el("div", "position:fixed;right:8px;bottom:70px;z-index:50;width:min(380px,calc(100vw - 16px));height:min(520px,70vh);display:none;flex-direction:column;gap:8px;padding:12px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:12px");
  const log = el("div", "flex:1;overflow:auto;white-space:pre-wrap;font-size:14px");
  const input = el("input", "width:100%;box-sizing:border-box"), send = el("button", "", "Kirim");
  input.placeholder = "Contoh: cara memperbaiki smash?";
  input.setAttribute("aria-label", "Pertanyaan");
  box.append(el("b", "", "Agen SMASH"), log, input, send);
  document.body.append(box, open);
  const say = (who, text) => {
    log.append(el("p", "", who + ": " + text));
    log.scrollTop = log.scrollHeight;
  };
  open.onclick = () => (box.style.display = box.style.display === "none" ? "flex" : "none");
  const ask = async () => {
    const message = input.value.trim();
    if (!message || send.disabled) return;
    say("Kamu", message);
    input.value = "";
    send.disabled = true;
    try {
      const r = await fetch("api/v1/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, session: sid, analysis: document.getElementById("res")?.innerText || "" }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error);
      say("SMASH", d.answer + (d.sources.length ? "\n\nSumber: " + d.sources.map(s => `[${s.id}] ${s.source}`).join(", ") : ""));
    } catch (e) {
      say("SMASH", "Agen tidak bisa dihubungi. Jalankan lewat: python server.py");
    }
    send.disabled = false;
  };
  send.onclick = ask;
  input.onkeydown = e => { if (e.key === "Enter") ask(); };
})();
