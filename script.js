// Nomor WhatsApp (format internasional: 62 tanpa angka 0 di depan)
const WA_NUMBER = "6282213706490";

// Menu di HP
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("menu");
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Tombol "Pilih paket ini" mengisi pilihan layanan di form
document.querySelectorAll("[data-pick]").forEach((btn) =>
  btn.addEventListener("click", () => {
    document.getElementById("layanan-pilih").value = btn.dataset.pick;
  })
);

// Form pesanan -> membuka WhatsApp dengan pesan otomatis
document.getElementById("order-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target;
  const pesan =
    `Halo, saya ingin memesan jasa.\n\n` +
    `Nama: ${f.nama.value}\n` +
    `Layanan: ${f.layanan.value}\n` +
    `Usaha: ${f.usaha.value || "-"}\n` +
    `Kebutuhan: ${f.detail.value || "-"}`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(pesan)}`, "_blank");
});

// Tahun di footer
document.getElementById("year").textContent = new Date().getFullYear();
