// =====================================================
// ROTI PAGI - SCRIPTS
// Menangani pengiriman form ke Google Sheets,
// notifikasi sukses, serta perhitungan harga otomatis
// =====================================================

// URL Web App dari Google Apps Script (ganti dengan URL kamu)
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby7f-ROWbhGyR6V0RByGA2aoWCNAHFj3G2Jwoxsh0tTdPuCfw2y7MH9XrvuW_Y-fpV2Hw/exec';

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
      document.getElementById('alertKueCustom').classList.remove('d-none');
      this.reset();
      updateHargaKue(); // reset tampilan harga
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
      updateHarga(); // reset tampilan harga
    } else {
      alert('Gagal mengirim pesanan. Silakan coba lagi.');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Terjadi kesalahan saat mengirim pesanan.');
  }
});

// =====================================================
// HARGA ESTIMASI KUE CUSTOM (Form Kue Custom)
// =====================================================
const hargaKueCustom = {
  "Kue Ulang Tahun": 150000,
  "Kue Pernikahan": 500000,
  "Snack Box": 25000
};

const selectJenisKue = document.querySelector('select[name="jenis_kue"]');
const inputJumlahKue = document.querySelector('#formKueCustom input[name="jumlah"]');
const inputHargaKue = document.getElementById('hargaKue');
const inputTotalKue = document.getElementById('totalKue');

function updateHargaKue() {
  const jenis = selectJenisKue.value;
  const jumlah = parseInt(inputJumlahKue.value) || 0;
  const harga = hargaKueCustom[jenis] || 0;

  inputHargaKue.value = harga ? 'Rp ' + harga.toLocaleString('id-ID') : '';
  inputTotalKue.value = harga && jumlah ? 'Rp ' + (harga * jumlah).toLocaleString('id-ID') : '';
}

if (selectJenisKue) {
  selectJenisKue.addEventListener('change', updateHargaKue);
  inputJumlahKue.addEventListener('input', updateHargaKue);
}

// =====================================================
// HARGA PRODUK & TOTAL OTOMATIS (Form Pemesanan Online)
// =====================================================
const hargaProduk = {
  "Almond Croffle": 22000,
  "Baguette": 22000,
  "Cinnamon Roll": 17000,
  "Cream Bagel": 28000,
  "Croissant": 18000,
  "Salted Bread": 15000
};

const selectProduk = document.querySelector('select[name="produk"]');
const inputJumlah = document.querySelector('#formPemesananOnline input[name="jumlah"]');
const inputHarga = document.getElementById('hargaProduk');
const inputTotal = document.getElementById('totalHarga');

function updateHarga() {
  const produk = selectProduk.value;
  const jumlah = parseInt(inputJumlah.value) || 0;
  const harga = hargaProduk[produk] || 0;

  inputHarga.value = harga ? 'Rp ' + harga.toLocaleString('id-ID') : '';
  inputTotal.value = harga && jumlah ? 'Rp ' + (harga * jumlah).toLocaleString('id-ID') : '';
}

if (selectProduk) {
  selectProduk.addEventListener('change', updateHarga);
  inputJumlah.addEventListener('input', updateHarga);
}