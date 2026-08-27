/* 4U Activity Widget
   Add this file to your existing site, then include:
   <script src="activity-widget.js"></script>
*/
(() => {
  const START_VISITS = 500000;
  let live = 10000;

  const style = document.createElement("style");
  style.textContent = `
    .u4-activity-card{margin:16px 0;padding:20px;border:1px solid #cfe0f3;border-radius:18px;background:linear-gradient(135deg,#ffffff,#eef6ff);box-shadow:0 10px 30px rgba(25,80,150,.08)}
    .u4-activity-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
    .u4-activity-title{font-size:15px;font-weight:900;color:#155bb5}
    .u4-live{display:inline-flex;align-items:center;gap:6px;font-size:11px;color:#155bb5;background:#eaf4ff;border:1px solid #c9def5;padding:6px 9px;border-radius:999px}
    .u4-dot{width:7px;height:7px;border-radius:50%;background:#1769c2;box-shadow:0 0 0 5px #1769c218;animation:u4pulse 1.6s infinite}
    .u4-stats{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:15px}
    .u4-stat{padding:15px;border-radius:14px;background:#fff;border:1px solid #e4ebf3}
    .u4-label{font-size:11px;color:#718096;margin-bottom:6px}
    .u4-number{font-size:25px;font-weight:950;color:#155bb5}
    .u4-number.live{color:#155bb5}
    .u4-sub{font-size:10px;color:#94a0ae;margin-top:4px}
    @keyframes u4pulse{50%{opacity:.45;transform:scale(.8)}}
    @media(max-width:520px){.u4-stats{grid-template-columns:1fr}}
  `;
  document.head.appendChild(style);

  function mount() {
    if (document.getElementById("u4ActivityCard")) return;
    const host = document.querySelector("#dashboard .hero") ||
                 document.querySelector("#dashboard") ||
                 document.querySelector("main") || document.body;
    if (!host) return;

    const card = document.createElement("div");
    card.id = "u4ActivityCard";
    card.className = "u4-activity-card";
    card.innerHTML = `
      <div class="u4-activity-head">
        <div class="u4-activity-title">نشاط المنصة</div>
        <div class="u4-live"><span class="u4-dot"></span> مباشر</div>
      </div>
      <div class="u4-stats">
        <div class="u4-stat">
          <div class="u4-label">زيارات المنصة</div>
          <div class="u4-number">+<span>${START_VISITS.toLocaleString()}</span></div>
          <div class="u4-sub">إجمالي الزيارات</div>
        </div>
        <div class="u4-stat">
          <div class="u4-label">نشاط مباشر</div>
          <div class="u4-number live">+<span id="u4Live">${live.toLocaleString()}</span></div>
          
        </div>
      </div>`;
    host.insertAdjacentElement("afterend", card);

    setInterval(() => {
      live += Math.floor(Math.random() * 81) + 20;
      const el = document.getElementById("u4Live");
      if (el) el.textContent = live.toLocaleString();
    }, 5000);
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
