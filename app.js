const all = (s) => document.querySelectorAll(s);

all(".nav-track a").forEach((a) => {
  if (location.pathname.endsWith(a.getAttribute("href"))) a.setAttribute("aria-current", "page");
});

all("[data-tab]").forEach((btn) => btn.addEventListener("click", () => {
  all("[data-tab]").forEach((b) => b.setAttribute("aria-pressed", b === btn));
  all("[data-pane]").forEach((p) => (p.hidden = p.dataset.pane !== btn.dataset.tab));
}));

const fileInput = document.querySelector('input[type="file"]');
fileInput?.addEventListener("change", () => {
  const file = fileInput.files[0];
  fileInput.setCustomValidity(file && file.size > 5 * 1024 * 1024 ? "File must be under 5 MB" : "");
  document.querySelector("[data-file-name]").textContent = file ? file.name : "Drop your resume here or click to choose";
  fileInput.reportValidity();
});

// Demo navigation only: remove this block when you connect Django.
all("form[data-next]").forEach((form) => form.addEventListener("submit", (e) => {
  e.preventDefault();
  const status = form.querySelector(".status-line");
  if (status) status.hidden = false;
  setTimeout(() => (location.href = form.dataset.next), status ? 1500 : 0);
}));

document.querySelector("[data-print]")?.addEventListener("click", () => window.print());

document.querySelector(".search-field")?.addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  all(".history-table tbody tr").forEach((r) => (r.hidden = !r.textContent.toLowerCase().includes(q)));
});

all("[data-delete]").forEach((b) => b.addEventListener("click", () => b.closest("tr").remove()));