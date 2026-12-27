// =====================================================
// ROTI PAGI - SCRIPTS
// Menangani pengiriman form ke Google Sheets,
// notifikasi sukses, perhitungan harga otomatis,
// toggle alamat pengiriman, validasi tanggal,
// dan cek tanggal penuh
// =====================================================

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycby7f-ROWbhGyR6V0RByGA2aoWCNAHFj3G2Jwoxsh0tTdPuCfw2y7MH9XrvuW_Y-fpV2Hw/exec';

// =====================================================
// FORM PEMESANAN KUE CUSTOM
// =====================================================
document.getElementById('formKueCustom').addEventListener('submit', async function (e) {
  e.preventDefault();

  const formData = new FormData(this);
  formData.append('formType', 'custom');

  // CEK TANGGAL PENUH
  const tanggal = formData.get('tanggal');
  const penuh = await cekTanggalPenuh('custom', tanggal);
  if (penuh) {
    alert('Tanggal ' + tanggal + ' sudah penuh. Silakan pilih tanggal lain.');
    return;
  }

  try {
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      body: formData
    });
    const result = await response.json();

    if (result.status === 'success') {
      document.getElementById('alertKueCustom').classList.remove('d-none');
      this.reset();
      updateHargaKue();
      resetAlamat('metodeKueCustom', 'alamatKueCustom');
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

  // CEK TANGGAL PENUH
  const tanggal = formData.get('tanggal');
  const penuh = await cekTanggalPenuh('online', tanggal);
  if (penuh) {
    alert('Tanggal ' + tanggal + ' sudah penuh. Silakan pilih tanggal lain.');
    return;
  }

  try {
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      body: formData
    });
    const result = await response.json();

    if (result.status === 'success') {
      document.getElementById('alertPemesananOnline').classList.remove('d-none');
      this.reset();
      updateHarga();
      resetAlamat('metodeOnline', 'alamatOnline');
    } else {
      alert('Gagal mengirim pesanan. Silakan coba lagi.');
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Terjadi kesalahan saat mengirim pesanan.');
  }
});

// =====================================================
// CEK TANGGAL PENUH (maks 5 pesanan per tanggal)
// =====================================================
async function cekTanggalPenuh(formType, tanggal) {
  try {
    const res = await fetch(SCRIPT_URL);
    const data = await res.json();
    const count = (data[formType] && data[formType][tanggal]) || 0;
    return count >= 5;
  } catch (error) {
    console.error('Error cek tanggal:', error);
    return false; // kalau error, biarkan form tetap jalan
  }
}

// =====================================================
// HARGA ESTIMASI KUE CUSTOM (Jenis × Ukuran)
// =====================================================
const hargaKueCustom = {
  "Kue Ulang Tahun": { "16 cm": 150000, "20 cm": 250000, "24 cm": 400000 },
  "Kue Pernikahan":  { "16 cm": 300000, "20 cm": 500000, "24 cm": 800000 },
  "Snack Box":       { "Isi 10 pcs": 25000, "Isi 20 pcs": 45000, "Isi 30 pcs": 65000 }
};

const opsiUkuran = {
  "Kue Ulang Tahun": ["16 cm", "20 cm", "24 cm"],
  "Kue Pernikahan":  ["16 cm", "20 cm", "24 cm"],
  "Snack Box":       ["Isi 10 pcs", "Isi 20 pcs", "Isi 30 pcs"]
};

const selectJenisKue = document.querySelector('select[name="jenis_kue"]');
const selectUkuran = document.getElementById('ukuranKue');
const inputJumlahKue = document.querySelector('#formKueCustom input[name="jumlah"]');
const inputHargaKue = document.getElementById('hargaKue');
const inputTotalKue = document.getElementById('totalKue');

function updateOpsiUkuran() {
  const jenis = selectJenisKue.value;
  selectUkuran.innerHTML = '<option value="">Pilih Ukuran...</option>';

  if (opsiUkuran[jenis]) {
    opsiUkuran[jenis].forEach(function (u) {
      const opt = document.createElement('option');
      opt.value = u;
      opt.textContent = u;
      selectUkuran.appendChild(opt);
    });
  }
}

function updateHargaKue() {
  const jenis = selectJenisKue.value;
  const ukuran = selectUkuran.value;
  const jumlah = parseInt(inputJumlahKue.value) || 0;
  const harga = (hargaKueCustom[jenis] && hargaKueCustom[jenis][ukuran]) || 0;

  inputHargaKue.value = harga ? 'Rp ' + harga.toLocaleString('id-ID') : '';
  inputTotalKue.value = harga && jumlah ? 'Rp ' + (harga * jumlah).toLocaleString('id-ID') : '';
}

if (selectJenisKue) {
  selectJenisKue.addEventListener('change', function () {
    updateOpsiUkuran();
    updateHargaKue();
  });
  selectUkuran.addEventListener('change', updateHargaKue);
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

// =====================================================
// TOGGLE ALAMAT PENGIRIMAN (Muncul jika pilih "Diantar")
// =====================================================
function setupAlamat(metodeId, alamatId) {
  const selectMetode = document.getElementById(metodeId);
  const alamat = document.getElementById(alamatId);
  const textareaAlamat = alamat.querySelector('textarea[name="alamat"]');

  if (!selectMetode) return;

  selectMetode.addEventListener('change', function () {
    if (this.value === 'Diantar') {
      alamat.classList.remove('d-none');
      textareaAlamat.setAttribute('required', 'required');
    } else {
      alamat.classList.add('d-none');
      textareaAlamat.removeAttribute('required');
      textareaAlamat.value = '';
    }
  });
}

function resetAlamat(metodeId, alamatId) {
  const selectMetode = document.getElementById(metodeId);
  const alamat = document.getElementById(alamatId);
  const textareaAlamat = alamat.querySelector('textarea[name="alamat"]');

  if (selectMetode) selectMetode.value = '';
  alamat.classList.add('d-none');
  textareaAlamat.removeAttribute('required');
  textareaAlamat.value = '';
}

setupAlamat('metodeKueCustom', 'alamatKueCustom');
setupAlamat('metodeOnline', 'alamatOnline');

// =====================================================
// VALIDASI TANGGAL: TIDAK BOLEH MASA LALU
// =====================================================
const today = new Date().toISOString().split('T')[0];
document.querySelectorAll('input[type="date"]').forEach(function (el) {
  el.setAttribute('min', today);
});