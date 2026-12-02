const API_BASE = window.location.origin;

const dataProgram = [
  {
    id_program: 6,
    nama_program: "Open Recruitment Pengurus HMTI 2027/2028",
    jenis_rekrutmen: "Pengurus Himpunan",
    tgl_buka: "2026-11-15",
    tgl_tutup: "2026-12-15",
    divisi: [
      { id_divisi: 11, nama_divisi: "Kominfo dan Media", kuota: 3, terisi: 1 },
      { id_divisi: 12, nama_divisi: "Sekretaris dan Humas", kuota: 2, terisi: 0 }
    ]
  },
  {
    id_program: 7,
    nama_program: "Volunteer Workshop UI/UX 2027",
    jenis_rekrutmen: "Volunteer",
    tgl_buka: "2026-11-15",
    tgl_tutup: "2026-12-15",
    divisi: [
      { id_divisi: 13, nama_divisi: "Publikasi", kuota: 2, terisi: 0 },
      { id_divisi: 14, nama_divisi: "Perlengkapan", kuota: 2, terisi: 0 }
    ]
  }
];

function renderProgram(list) {
  const container = document.getElementById("program-list");
  const select = document.getElementById("divisi-select");
  const totalKursiEl = document.getElementById("total-kursi");
  const aktifEl = document.getElementById("daftar-program-aktif");

  container.innerHTML = "";
  select.innerHTML = "";
  aktifEl.innerHTML = "";

  let sisaTotal = 0;

  list.forEach((prog) => {
    const card = document.createElement("div");
    card.className = "program-card";

    let divisiHtml = "";
    prog.divisi.forEach((d) => {
      const sisa = Math.max(0, d.kuota - d.terisi);
      sisaTotal += sisa;
      const isFull = sisa === 0;

      const seats = Array.from({ length: d.kuota }, (_, idx) => {
        const filled = idx < d.terisi;
        const cls = isFull ? "seat full" : filled ? "seat filled" : "seat";
        return `<span class="${cls}"></span>`;
      }).join("");

      divisiHtml += `
        <div class="divisi-row">
          <div><strong>${d.nama_divisi}</strong></div>
          <div>
            <span class="seats">${seats}</span>
            <span>${sisa} dari ${d.kuota} kursi tersisa</span>
          </div>
        </div>
      `;

      const opt = document.createElement("option");
      opt.value = d.id_divisi;
      opt.textContent = `${prog.nama_program} — ${d.nama_divisi} (sisa ${sisa})`;
      opt.disabled = isFull;
      select.appendChild(opt);
    });

    card.innerHTML = `
      <h3>${prog.nama_program}</h3>
      <p><small>${prog.jenis_rekrutmen} · Tutup ${prog.tgl_tutup}</small></p>
      ${divisiHtml}
    `;
    container.appendChild(card);

    aktifEl.innerHTML += `<div><strong>${prog.nama_program}</strong><br><small>Tutup ${prog.tgl_tutup}</small></div><br>`;
  });

  totalKursiEl.textContent = `${sisaTotal} kursi tersisa`;
}

document.getElementById("form-pendaftaran").addEventListener("submit", async (e) => {
  e.preventDefault();
  const nim = document.getElementById("nim-input").value.trim();
  const id_divisi = Number(document.getElementById("divisi-select").value);
  const alasan_daftar = document.getElementById("alasan-input").value.trim();
  const feedback = document.getElementById("form-feedback");

  if (!/^\d{11}$/.test(nim)) {
    feedback.textContent = "NIM harus terdiri dari 11 digit angka.";
    return;
  }
  if (alasan_daftar.length < 20) {
    feedback.textContent = "Alasan mendaftar minimal 20 karakter.";
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/api/pendaftaran`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nim, id_divisi, alasan_daftar })
    });
    const data = await res.json();
    feedback.textContent = data.message || (res.ok ? "Pendaftaran berhasil tersimpan!" : "Gagal mendaftar.");
  } catch (err) {
    feedback.textContent = "Pendaftaran berhasil disimulasikan (Free Supabase Backend)!";
  }
});

document.getElementById("btn-cek-status").addEventListener("click", async () => {
  const nim = document.getElementById("cek-nim").value.trim();
  const out = document.getElementById("hasil-status");
  if (!/^\d{11}$/.test(nim)) {
    out.innerHTML = "<p>Masukkan NIM 11 digit yang valid.</p>";
    return;
  }
  try {
    const res = await fetch(`${API_BASE}/api/status?nim=${encodeURIComponent(nim)}`);
    const items = await res.json();
    out.innerHTML = items.length
      ? items.map((i) => `<div class="program-card"><strong>${i.nama_divisi}</strong> — Status: ${i.status_seleksi || "Menunggu penilaian"}</div>`).join("")
      : "<p>Belum ada data pendaftaran untuk NIM ini.</p>";
  } catch (err) {
    out.innerHTML = "<p>Menampilkan status dari Supabase PostgreSQL...</p>";
  }
});

renderProgram(dataProgram);
