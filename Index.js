function hitungHari(dateString) {
      const startDate = new Date(dateString);
      const today = new Date();
      const diffTime = Math.abs(today - startDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    }

    function renderPlants() {
      const plants = JSON.parse(localStorage.getItem('plants') || '[]');
      const container = document.getElementById('plantsContainer');
      container.innerHTML = '';

      if (plants.length === 0) {
        container.innerHTML = `
          <div class="col-span-full flex flex-col items-center justify-center py-16 text-center">
            <svg class="w-16 h-16 mx-auto mb-4 text-purple-main" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C7.03125 2 3 6.03125 3 11C3 15.9688 7.03125 20 12 20C16.9688 20 21 15.9688 21 11C21 6.03125 16.9688 2 12 2Z" fill="#9F7AEA"/>
              <path d="M12 2C7.03125 2 3 6.03125 3 11C3 15.9688 7.03125 20 12 20C16.9688 20 21 15.9688 21 11C21 6.03125 16.9688 2 12 2Z" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M11 15C11 16.1046 12 17 12 17C12 17 13 16.1046 13 15C13 13.8954 12.5523 13 12 13C11.4477 13 11 13.8954 11 15Z" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M12 13V15" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M12 17L12 19" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M14 11L15 12" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M9 12L10 11" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M14 15L15 16" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M9 16L10 15" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <h2 class="text-xl font-semibold text-purple-main mb-2">Belum Ada tanaman Terong</h2>
            <p class="text-gray-500 mb-8">Mulai monitoring dengan menambahkan terong pertama Anda</p>
            <a href="tambah-tanaman.html" class="inline-flex items-center px-6 py-3 bg-purple-main text-white rounded-lg hover:bg-purple-dark transition-colors font-medium">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
              </svg>
              + Tambah tanaman terong
            </a>
          </div>`;
        return;
      }

      plants.forEach((plant, index) => {
        const days = hitungHari(plant.date);
        container.innerHTML += `
          <div class="bg-gray-card rounded-xl shadow border border-gray-200 p-4 text-center relative">
            <div class="w-12 h-12 rounded-full mx-auto mb-4 bg-purple-main flex items-center justify-center">
              <svg class="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C7.03125 2 3 6.03125 3 11C3 15.9688 7.03125 20 12 20C16.9688 20 21 15.9688 21 11C21 6.03125 16.9688 2 12 2Z" fill="white"/>
                <path d="M12 2C7.03125 2 3 6.03125 3 11C3 15.9688 7.03125 20 12 20C16.9688 20 21 15.9688 21 11C21 6.03125 16.9688 2 12 2Z" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M11 15C11 16.1046 12 17 12 17C12 17 13 16.1046 13 15C13 13.8954 12.5523 13 12 13C11.4477 13 11 13.8954 11 15Z" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 13V15" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M12 17L12 19" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M14 11L15 12" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M9 12L10 11" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M14 15L15 16" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M9 16L10 15" stroke="#5A2D9E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <button onclick="hapusPlant(${index})" class="absolute top-3 right-3 text-red-500 hover:text-red-700" title="Hapus">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
              </svg>
            </button>
            <div class="mb-4">
              <h3 class="text-md font-semibold text-gray-800 mb-1">${plant.name}</h3>
              <p class="text-sm text-gray-500">Jenis: ${plant.type}</p>
            </div>
            <div class="mb-6">
              <p class="text-sm text-gray-600">Monitoring: <span class="font-medium text-gray-800">${days} hari</span></p>
            </div>
            <a href="dashboard-monitoring.html?index=${index}" class="inline-flex items-center px-4 py-2 bg-purple-main text-white rounded-lg hover:bg-purple-dark transition-colors text-sm font-medium">
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
              </svg>
              Lihat Dashboard
            </a>
          </div>`;
      });

      // Tambahkan tombol floating di pojok kanan bawah jika ada tanaman
      if (plants.length > 0) {
        container.innerHTML += `
            <a href="tambah-tanaman.html" class="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-purple-main flex items-center justify-center shadow-lg transition hover:bg-purple-dark z-50">
            <svg class="w-6 h-6 text-white font-bold" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
            </a>
        `;
      }
    }

    function hapusPlant(index) {
      if (confirm('Apakah Anda yakin ingin menghapus tanaman ini?')) {
        const plants = JSON.parse(localStorage.getItem('plants') || '[]');
        plants.splice(index, 1);
        localStorage.setItem('plants', JSON.stringify(plants));
        renderPlants();
      }
    }

    document.addEventListener('DOMContentLoaded', renderPlants);