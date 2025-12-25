(function () {
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeBtn");
  const printBtn = document.getElementById("printBtn");
  const yearEl = document.getElementById("year");
  const toast = document.getElementById("toast");

  yearEl.textContent = String(new Date().getFullYear());

  // Theme init
  const saved = localStorage.getItem("cv_theme");
  if (saved === "light" || saved === "dark") {
    root.setAttribute("data-theme", saved);
  }

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => toast.classList.remove("show"), 1400);
  }

  themeBtn?.addEventListener("click", () => {
    const cur = root.getAttribute("data-theme");
    const next = cur === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("cv_theme", next);
    showToast(`Tema: ${next}`);
  });

  printBtn?.addEventListener("click", () => {
    // Print dialog -> user bisa "Save as PDF"
    window.print();
  });

  // Copy email (data-copy="email")
  document.querySelectorAll("[data-copy='email']").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        showToast("Email disalin");
      } catch {
        showToast("Gagal menyalin (browser kamu pelit izin)");
      }
    });
  });
})();
