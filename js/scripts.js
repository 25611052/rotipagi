const SCRIPT_URL = 'URL_WEB_APP_GOOGLE_SCRIPT_KAMU'; // Ganti dengan link web app kamu

document.getElementById('formKueCustom').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    formData.append('formType', 'custom');

    fetch(SCRIPT_URL, { method: 'POST', body: formData })
    .then(response => {
        alert('Pesanan Kue Custom berhasil dikirim!');
        this.reset();
    })
    .catch(error => alert('Terjadi kesalahan saat mengirim data.'));
});

document.getElementById('formPesananOnline').addEventListener('submit', function(e) {
    e.preventDefault();
    const formData = new FormData(this);
    formData.append('formType', 'online');

    fetch(SCRIPT_URL, { method: 'POST', body: formData })
    .then(response => {
        alert('Pesanan Online berhasil dikirim!');
        this.reset();
    })
    .catch(error => alert('Terjadi kesalahan saat mengirim data.'));
});