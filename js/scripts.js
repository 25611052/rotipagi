// =====================================================
// GANTI URL DI BAWAH INI DENGAN URL WEB APP APPS SCRIPT
// =====================================================
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyDenlP0BVXC8gTatTKa4XB2Rjs7iteXFES56Yx0z-8yWt25BrrvhZ5dVIu1iGiMNAl4A/exec';

// =====================================================
// FORM PEMESANAN KUE CUSTOM
// =====================================================
document.getElementById('formKueCustom').addEventListener('submit', async function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  formData.append('formType', 'custom');

  try {
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      body: formData
    });
    const result = await response.json();

    if (result.status === 'success') {
      // Tampilkan alert sukses
      document.getElementById('alertKueCustom').classList.remove('d-none');
      // Kosongkan form
      this.reset();
    } else {
      alert('Gagal mengirim pesanan. Silakan coba lagi.');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Terjadi kesalahan saat mengirim pesanan.');
  }
});

// =====================================================
// FORM PEMESANAN ONLINE
// =====================================================
document.getElementById('formPemesananOnline').addEventListener('submit', async function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  formData.append('formType', 'online');

  try {
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      body: formData
    });
    const result = await response.json();

    if (result.status === 'success') {
      // Tampilkan alert sukses
      document.getElementById('alertPemesananOnline').classList.remove('d-none');
      // Kosongkan form
      this.reset();
    } else {
      alert('Gagal mengirim pesanan. Silakan coba lagi.');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Terjadi kesalahan saat mengirim pesanan.');
  }
});