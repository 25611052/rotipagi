// Link Web App dari Google Apps Script kamu
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbz6Gq_i-aMLLIM6fYPmSKyoqSRHc_oNfwRG4r0x3OpPNuT1n-Mj85MycdgFElCEYMOeHQ/exec';

// Menangani Form Pemesanan Kue Custom
document.getElementById('formKueCustom').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    formData.append('formType', 'custom');

    fetch(SCRIPT_URL, {
        method: 'POST',
        body: formData
    })
    .then(response => {
        alert('Pesanan Kue Custom berhasil dikirim!');
        this.reset();
    })
    .catch(error => {
        alert('Terjadi kesalahan saat mengirim data.');
        console.error('Error:', error);
    });
});

// Menangani Form Pemesanan Online
document.getElementById('formPesananOnline').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(this);
    formData.append('formType', 'online');

    fetch(SCRIPT_URL, {
        method: 'POST',
        body: formData
    })
    .then(response => {
        alert('Pesanan Online berhasil dikirim!');
        this.reset();
    })
    .catch(error => {
        alert('Terjadi kesalahan saat mengirim data.');
        console.error('Error:', error);
    });
});