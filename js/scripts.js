// =====================================================
// ROTI PAGI - SCRIPTS
// Menangani pengiriman form ke Google Sheets
// =====================================================

// URL Web App dari Google Apps Script (ganti dengan URL kamu)
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby7f-ROWbhGyR6V0RByGA2aoWCNAHFj3G2Jwoxsh0tTdPuCfw2y7MH9XrvuW_Y-fpV2Hw/exec';

// =====================================================
// FORM PEMESANAN KUE CUSTOM
// =====================================================
document.getElementById('formKueCustom').addEventListener('submit', async function (e) {
  e.preventDefault(); // Cegah reload halaman

  const formData = new FormData(this);
  formData.append('formType', 'custom'); // Penanda jenis form

  try {
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      body: formData
    });
    const result = await response.json();

    if (result.status === 'success') {
      // Tampilkan alert sukses
      document.getElementById('alertKueCustom').classList.remove('d-none');
      this.reset(); // Kosongkan form setelah sukses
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
      document.getElementById('alertPemesananOnline').classList.remove('d-none');
      this.reset();
    } else {
      alert('Gagal mengirim pesanan. Silakan coba lagi.');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Terjadi kesalahan saat mengirim pesanan.');
  }
});