// ===== 1. Menu hamburger (semua halaman) =====
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

if (hamburger && menu) {
    hamburger.addEventListener("click", function () {
        menu.classList.toggle("tampil");
    });
}

// ===== 2. Fungsi format Rupiah =====
function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

// ===== 3. Hitung total & validasi (hanya di halaman pesan.html) =====
const form = document.getElementById("formPesan");

if (form) {
    const kue = document.getElementById("kue");
    const jumlah = document.getElementById("jumlah");
    const tanggal = document.getElementById("tanggal");
    const total = document.getElementById("total");
    const rincianBiaya = document.getElementById("rincianBiaya");

    function hitungTotal() {
        const harga = parseInt(kue.value) || 0;
        const qty = parseInt(jumlah.value) || 0;
        const subtotal = harga * qty;
        const ongkir = subtotal > 0 && subtotal < 100000 ? 10000 : 0;
        const hasil = subtotal + ongkir;

        total.textContent = formatRupiah(hasil);
        if (rincianBiaya) {
            rincianBiaya.textContent =
                "Subtotal: " + formatRupiah(subtotal) +
                " | Ongkir: " + formatRupiah(ongkir);
        }
        return { subtotal, ongkir, hasil };
    }

    hitungTotal();
    kue.addEventListener("change", hitungTotal);
    jumlah.addEventListener("input", hitungTotal);

    form.addEventListener("reset", function () {
        setTimeout(hitungTotal, 0);
    });

    // ===== 4. Validasi & ringkasan pesanan =====
    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const nama = document.getElementById("nama").value.trim();
        const wa = document.getElementById("wa").value.trim();
        const tglVal = tanggal.value;
        const error = document.getElementById("pesanError");
        const ringkasan = document.getElementById("ringkasan");

        if (nama.length < 3) {
            error.textContent = "Nama minimal 3 huruf.";
            return;
        }

        if (!/^08[0-9]{8,11}$/.test(wa)) {
            error.textContent = "Nomor WhatsApp harus diawali 08 dan berisi 10-13 angka.";
            return;
        }

        // Latihan 4.3: tanggal antar minimal besok
        if (!tglVal) {
            error.textContent = "Silakan pilih tanggal antar.";
            return;
        }

        const besok = new Date();
        besok.setHours(0, 0, 0, 0);
        besok.setDate(besok.getDate() + 1);

        const parts = tglVal.split("-");
        const tglDipilih = new Date(
            parseInt(parts[0], 10),
            parseInt(parts[1], 10) - 1,
            parseInt(parts[2], 10)
        );

        if (tglDipilih < besok) {
            error.textContent = "Tanggal antar minimal besok.";
            return;
        }

        error.textContent = "";

        const namakue = kue.options[kue.selectedIndex].text.split("-")[0].trim();
        const { subtotal, ongkir, hasil } = hitungTotal();

        ringkasan.innerHTML =
            "<h3>Terima kasih, " + nama + "!</h3>" +
            "<p>Pesanan: " + jumlah.value + " x " + namakue + "</p>" +
            "<p>Tanggal Antar: " + tglVal + "</p>" +
            "<p>Subtotal: " + formatRupiah(subtotal) + " | Ongkir: " + formatRupiah(ongkir) + "</p>" +
            "<p>Total bayar: <strong>" + formatRupiah(hasil) + "</strong></p>" +
            "<p>Konfirmasi akan dikirim ke WhatsApp " + wa + ".</p>";
        ringkasan.style.display = "block";
    });
}

// ===== 5. Latihan 4.4: Tombol "Ke Atas" saat scroll > 300px =====
const btnKeAtas = document.createElement("button");
btnKeAtas.textContent = "↑ Ke Atas";
btnKeAtas.className = "btn-ke-atas";
btnKeAtas.type = "button";
document.body.appendChild(btnKeAtas);

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        btnKeAtas.style.display = "block";
    } else {
        btnKeAtas.style.display = "none";
    }
});

btnKeAtas.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});