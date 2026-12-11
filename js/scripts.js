// Link Web App dari Google Apps Script kamu
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxByOkSY-rT85uU0Snke2byaw87RGITa2s6jx2HIFsjvSjfqi9GXj6n0LLteV7Irv1s/exec';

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