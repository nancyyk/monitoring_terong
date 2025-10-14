    document.getElementById('plantForm').addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const type = document.getElementById('type').value;
      const api = document.getElementById('api').value;
      const date = new Date().toISOString().slice(0, 10); // Automatically use today's date

      const newPlant = { name, type, api, date };
      const plants = JSON.parse(localStorage.getItem('plants') || '[]');
      plants.push(newPlant);
      localStorage.setItem('plants', JSON.stringify(plants));

      alert('Tanaman berhasil ditambahkan!');
      window.location.href = "index.html";
    });