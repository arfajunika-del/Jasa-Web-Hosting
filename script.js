
// MENU MOBILE
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

hamburger.addEventListener("click", function() {
    menu.classList.toggle("active");
});

// TUTUP MENU SETELAH DIKLIK
document.querySelectorAll(".menu a").forEach(link => {
    link.addEventListener("click", function() {
        menu.classList.remove("active");
    });
});

// NOMOR WHATSAPP
// Ganti dengan nomor WhatsApp bisnis Anda
const nomorWA = "6281234567890";

// TOMBOL PESAN PAKET
document.querySelectorAll(".order").forEach(button => {

    button.addEventListener("click", function(event) {
        event.preventDefault();

        const paket = this.dataset.package;

        const pesan = `Halo ArfaHost, saya ingin memesan paket hosting ${paket}. Mohon informasi lebih lanjut.`;

        const url = `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`;

        window.open(url, "_blank");
    });

});

// TOMBOL KONTAK
document.getElementById("contactBtn").addEventListener("click", function(event) {
    event.preventDefault();

    const pesan = "Halo ArfaHost, saya ingin bertanya tentang layanan hosting.";

    window.open(
        `https://wa.me/${nomorWA}?text=${encodeURIComponent(pesan)}`,
        "_blank"
    );
});
