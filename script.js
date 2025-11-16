document.getElementById('feedbackForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const message = document.getElementById('message').value.trim();

    if (name === '' || message === '') {
        alert('Nama dan Pesan harus diisi.');
        return;
    }

    // Tampilkan pesan sukses
    const successMessage = document.getElementById('successMessage');
    successMessage.textContent = 'Umpan balik Anda telah dicatat. Silakan kirim detail lengkapnya ke [Email Anda] untuk tindak lanjut.';
    successMessage.style.display = 'block';

    // Reset form
    document.getElementById('feedbackForm').reset();
});

// Tambahkan fungsionalitas untuk tombol Riwayat Transaksi
document.querySelector('.transaction-history button').addEventListener('click', function() {
    alert('Fitur Riwayat Transaksi belum diimplementasikan. Ini memerlukan backend untuk menampilkan data transaksi.');
});
