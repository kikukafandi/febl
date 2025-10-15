// File: assets/js/simulator.js
// Penjelasan: Script ini mengelola interaksi di halaman simulator Wokwi.
// Saat ini berisi event listener dummy sebagai placeholder.

document.addEventListener('DOMContentLoaded', () => {
    const refreshBtn = document.getElementById('refreshBtn');
    const sendCodeBtn = document.getElementById('sendCodeBtn');

    if (refreshBtn) {
        refreshBtn.addEventListener('click', () => {
            const iframe = document.querySelector('iframe');
            if (iframe) {
                // Cara sederhana untuk 'refresh' iframe adalah dengan me-reload src-nya.
                iframe.src = iframe.src;
                alert('Simulator is refreshing...');
            }
        });
    }

    if (sendCodeBtn) {
        sendCodeBtn.addEventListener('click', () => {
            // TODO: Kirim kode dari playground ke simulator via API.
            // Ini adalah placeholder untuk fungsionalitas masa depan.
            // Logikanya nanti akan mengambil kode dari state/localStorage yang disimpan 
            // oleh playground.js, lalu mengirimkannya ke Wokwi API.
            alert('Fitur ini belum tersedia! (Placeholder untuk integrasi API)');
        });
    }
});