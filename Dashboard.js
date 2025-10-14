// Ambil plant yang dipilih (sudah ada di kode Anda)
let plants = JSON.parse(localStorage.getItem('plants') || '[]');
const plantIndex = new URLSearchParams(window.location.search).get('index');
const plant = plants[plantIndex] || null;

// Sanitasi dan pembuat URL
function normalizeApiInput(raw) {
  if (!raw || typeof raw !== 'string') return '';
  return raw.trim().replace(/\/+$/, ''); // hapus trailing slash
}

function makeSensorUrl(apiInputRaw, path) {
  const defaultBase = 'https://monitoring-terong-default-rtdb.firebaseio.com';
  const raw = normalizeApiInput(apiInputRaw);
  const base = raw || defaultBase;
  // kalau user memberi URL lengkap yang berakhir .json, pakai langsung
  if (base.endsWith('.json')) return base;
  // kalau tidak, tambahkan path
  return base.replace(/\/+$/, '') + path;
}

// fetch aman, kembalikan null saat error
async function fetchSafe(url) {
  try {
    const res = await fetch(encodeURI(url));
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    console.warn('fetch gagal:', url, e);
    return null;
  }
}

// === Info Tanaman ===
if (plant) {
  document.getElementById("plant-info").textContent =
    `${plant.name} ~ Jenis: ${plant.type} ~ ${Math.ceil((new Date() - new Date(plant.date)) / (1000 * 60 * 60 * 24))} hari pemantauan`;
}

// === Fetch Data Sensor ===
async function fetchSensorData() {
  const apiInputRaw = plant && plant.api ? String(plant.api) : '';
  const kelembapanUrl = makeSensorUrl(apiInputRaw, '/data_sensor/kelembapan.json');
  const penyiramanUrl = makeSensorUrl(apiInputRaw, '/data_sensor/penyiraman.json');
  const phUrl = makeSensorUrl(apiInputRaw, '/data_sensor/ph_air.json');

  // jika Anda ingin fetch paralel:
  const [kelembapanData, penyiramanData, phData] = await Promise.all([
    fetchSafe(kelembapanUrl),
    fetchSafe(penyiramanUrl),
    fetchSafe(phUrl)
  ]);

  // ambil nilai 'nilai' dari JSON
  const kelembapan = kelembapanData && typeof kelembapanData.nilai === 'number' ? kelembapanData.nilai : null;
  const penyiraman = penyiramanData && (typeof penyiramanData.status === 'number' || typeof penyiramanData.status === 'string') ? Number(penyiramanData.status) : null;
  const ph = phData?.ph ?? phData?.nilai ?? null;

  // Update kelembapan
  updateKelembapan(kelembapan);

  // Update penyiraman
  if (penyiraman !== null) {
    document.getElementById("penyiraman").textContent = penyiraman === 1 ? "ON" : "OFF";
  } else {
    document.getElementById("penyiraman").textContent = "Loading...";
  }

  // Update pH air
  if (ph !== null) {
    document.getElementById("ph-air").textContent = ph.toFixed(1);
    let statusPh = "";
    if (ph < 5.5) statusPh = "Asam";
    else if (ph > 6.5) statusPh = "Basa";
    else statusPh = "Optimal";
    document.getElementById("ph-status").innerHTML =
      "Status: <span class='font-semibold'>" + statusPh + "</span>";
    document.getElementById("ph-bar").style.width = (ph / 14) * 100 + "%";
  } else {
    document.getElementById("ph-air").textContent = "0";
    document.getElementById("ph-status").innerHTML =
      "Status: <span class='font-semibold'>Loading...</span>";
    document.getElementById("ph-bar").style.width = "0%";
  }

}

// === KELEMBAPAN TANAH ===
function updateKelembapan(val) {
  if (val !== null && typeof val === 'number') {
    document.getElementById('kelembapanPersen').textContent = val + '%';
    document.getElementById('kelembapanBar').style.width = val + '%';

    let status = '--', statusClass = 'text-gray-400';
    if (val >= 70 && val <= 80) {
      status = 'Optimal'; statusClass = 'text-green-600';
    } else if (val < 70) {
      status = 'Kurang'; statusClass = 'text-yellow-500';
    } else {
      status = 'Terlalu Tinggi'; statusClass = 'text-red-500';
    }

    const statusSpan = document.getElementById('kelembapanStatus');
    statusSpan.textContent = status;
    statusSpan.className = statusClass + ' font-semibold';
  } else {
    document.getElementById('kelembapanPersen').textContent = '--%';
    document.getElementById('kelembapanBar').style.width = '0%';
    const statusSpan = document.getElementById('kelembapanStatus');
    statusSpan.textContent = 'Tidak Terdeteksi';
    statusSpan.className = 'text-red-500 font-semibold';
  }
}

// Jalankan fetch data
setInterval(fetchSensorData, 5000);
fetchSensorData();
