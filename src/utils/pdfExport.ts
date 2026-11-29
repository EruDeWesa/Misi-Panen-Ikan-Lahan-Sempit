import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { APP_CONFIG } from '../config/appConfig';
import { AppState } from '../types';
import { drawLabChartOnCanvas } from './chartCanvas';

export function exportStudentReportPdf(state: AppState): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const contentW = pageW - marginX * 2;
  let y = 16;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageH - 18) {
      doc.addPage();
      y = 18;
    }
  };

  const writeSectionHeader = (title: string) => {
    ensureSpace(14);
    doc.setFillColor(230, 242, 246);
    doc.roundedRect(marginX, y, contentW, 8, 1.5, 1.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 41, 56);
    doc.text(title, marginX + 3, y + 5.5);
    y += 11;
  };

  const writeLabelValue = (label: string, value: string) => {
    const cleanVal = value.trim() || '(Belum diisi)';
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(71, 101, 119);
    const labelLines = doc.splitTextToSize(label, contentW);
    ensureSpace(labelLines.length * 4.5 + 8);
    doc.text(labelLines, marginX, y);
    y += labelLines.length * 4.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(15, 41, 56);
    const valLines = doc.splitTextToSize(cleanVal, contentW);
    ensureSpace(valLines.length * 4.8 + 4);
    doc.text(valLines, marginX, y);
    y += valLines.length * 4.8 + 3;
  };

  // Header Dokumen
  doc.setFillColor(2, 132, 199);
  doc.rect(0, 0, pageW, 26, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(255, 255, 255);
  doc.text('LEMBAR KERJA PESERTA DIDIK (LKPD) DIGITAL', marginX, 11);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.text(
    `${APP_CONFIG.appTitle} — ${APP_CONFIG.subject} (${APP_CONFIG.gradeLevel})`,
    marginX,
    18.5
  );
  y = 33;

  // Identitas Siswa & Sekolah
  const schoolName = state.identity.sekolah.trim() || APP_CONFIG.defaultSchoolName;
  const printDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    theme: 'grid',
    styles: { fontSize: 9.5, cellPadding: 2.5, textColor: [15, 41, 56] },
    headStyles: { fillColor: [230, 242, 246], textColor: [15, 41, 56], fontStyle: 'bold' },
    body: [
      ['Nama Siswa', state.identity.nama || '-', 'Kelas / No. Absen', `${state.identity.kelas || '-'} / ${state.identity.absen || '-'}`],
      ['Sekolah', schoolName, 'Tanggal Pengerjaan', state.identity.tanggal || printDate],
    ],
  });

  y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 7;

  // Tujuan Pembelajaran
  writeSectionHeader('Tujuan Pembelajaran');
  APP_CONFIG.learningObjectives.forEach((obj, idx) => {
    const lines = doc.splitTextToSize(`${idx + 1}. ${obj}`, contentW);
    ensureSpace(lines.length * 4.5 + 2);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 41, 56);
    doc.text(lines, marginX, y);
    y += lines.length * 4.5 + 1.5;
  });
  y += 3;

  // Misi 1
  writeSectionHeader('Misi 1 — Temukan Masalah (Misteri Ikan Cepat Stres)');
  writeLabelValue('Pertanyaan yang diajukan siswa:', state.mission1.pertanyaanSiswa);
  writeLabelValue('Dugaan awal (hipotesis):', state.mission1.dugaanAwal);

  // Misi 2
  writeSectionHeader('Misi 2 — Pelajari Konsep (Ikan, Wadah & Kualitas Air)');
  const matchingScore = APP_CONFIG.matchingActivity.items.filter(
    (item) => state.mission2.matching[item.id] === item.correctKey
  ).length;
  writeLabelValue(
    'Hasil aktivitas menjodohkan konsep:',
    `${matchingScore} dari ${APP_CONFIG.matchingActivity.items.length} pasangan tepat.`
  );

  // Misi 3
  writeSectionHeader('Misi 3 — Lab Maya Kolam Virtual (Data Simulasi)');
  writeLabelValue('Variabel Bebas (yang diubah-ubah):', state.mission3.variabelBebas);
  writeLabelValue('Variabel Terikat (yang diamati/diukur):', state.mission3.variabelTerikat);
  writeLabelValue('Variabel Kontrol (yang dijaga tetap):', state.mission3.variabelKontrol);
  writeLabelValue('Catatan Pengamatan Eksperimen:', state.mission3.catatanPengamatan);

  ensureSpace(35);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 101, 119);
  doc.text(
    'Tabel Rekam Data Simulasi (Catatan: angka di bawah adalah data simulasi edukatif, bukan hasil pengukuran kolam nyata):',
    marginX,
    y
  );
  y += 4;

  autoTable(doc, {
    startY: y,
    margin: { left: marginX, right: marginX },
    theme: 'striped',
    styles: { fontSize: 8.5, cellPadding: 2, textColor: [15, 41, 56] },
    headStyles: { fillColor: [2, 132, 199], textColor: [255, 255, 255] },
    head: [['Uji', 'Ikan', 'Volume (L)', 'Benih', 'Pakan (%)', 'Aerator', 'Padat Tebar', 'DO (mg/L)', 'Amonia (mg/L)', 'Status']],
    body: state.mission3Records.map((r) => [
      `#${r.trialNumber}`,
      r.species === 'lele' ? 'Lele' : 'Nila',
      `${r.volumeLiter}`,
      `${r.fishCount}`,
      `${r.feedPercent}%`,
      r.aeratorOn ? 'Aktif' : 'Mati',
      `${r.density} ekor/L`,
      `${r.oxygenMgL}`,
      `${r.ammoniaMgL}`,
      r.statusLabel,
    ]),
  });
  y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 7;

  // Misi 4 + Grafik
  writeSectionHeader('Misi 4 — Olah Data & Grafik Hasil Percobaan');
  writeLabelValue(
    'Verifikasi hitung padat tebar Percobaan #1:',
    state.mission4.hitungPadatTebar1
      ? `${state.mission4.hitungPadatTebar1} ekor/liter (${state.mission4.hitungVerified ? 'Terverifikasi Benar' : 'Belum diverifikasi'})`
      : '-'
  );
  writeLabelValue('Interpretasi pola hasil percobaan:', state.mission4.polaHasil);

  if (state.mission3Records.length > 0) {
    ensureSpace(80);
    const offscreen = document.createElement('canvas');
    offscreen.width = 720;
    offscreen.height = 340;
    drawLabChartOnCanvas(offscreen, state.mission3Records);
    const chartDataUrl = offscreen.toDataURL('image/png');
    const imgHeight = (contentW * 340) / 720;
    doc.addImage(chartDataUrl, 'PNG', marginX, y, contentW, imgHeight);
    y += imgHeight + 6;
  }

  // Misi 5
  writeSectionHeader('Misi 5 — Rancang Solusi Budi Daya Lahan Sempit');
  const wadah = APP_CONFIG.designChallenge.containers.find(
    (c) => c.id === state.mission5.wadahId
  );
  const ikan = APP_CONFIG.designChallenge.speciesOptions.find(
    (s) => s.id === state.mission5.ikanId
  );
  const pakan = APP_CONFIG.designChallenge.feedPackages.find(
    (f) => f.id === state.mission5.paketPakanId
  );
  const addons = APP_CONFIG.designChallenge.addons.filter((a) =>
    state.mission5.komponenTambahan.includes(a.id)
  );
  const totalCost =
    (wadah?.price || 0) +
    (ikan ? ikan.pricePerFish * state.mission5.jumlahBenih : 0) +
    (pakan?.price || 0) +
    addons.reduce((acc, a) => acc + a.price, 0);
  const designDensity = wadah
    ? (state.mission5.jumlahBenih / wadah.volumeLiter).toFixed(2)
    : '-';

  writeLabelValue(
    'Komponen Rancangan Terpilih:',
    `Wadah: ${wadah?.name || '-'} | Jenis Ikan: ${ikan?.name || '-'} (${state.mission5.jumlahBenih} ekor, padat tebar ${designDensity} ekor/L) | Pakan: ${pakan?.name || '-'} | Tambahan: ${addons.length > 0 ? addons.map((a) => a.name).join(', ') : 'Tidak ada'} | Estimasi Total Biaya: Rp${totalCost.toLocaleString('id-ID')}`
  );
  writeLabelValue('Alasan Teknis Pemilihan Desain:', state.mission5.alasanDesain);
  writeLabelValue('Prediksi Keberhasilan Panen:', state.mission5.prediksiKeberhasilan);

  // Misi 6
  writeSectionHeader('Misi 6 — Kesimpulan & Refleksi Diri');
  writeLabelValue('Kesimpulan terhadap hipotesis awal:', state.mission6.kesimpulanHipotesis);
  writeLabelValue('Kaitan dengan kehidupan sehari-hari:', state.mission6.kaitanSehariHari);
  writeLabelValue('Refleksi pembelajaran:', state.mission6.refleksiDiri);

  // Misi 7 & Skor Akhir
  writeSectionHeader('Misi 7 — Evaluasi (Kuis Juragan Ikan) & Capaian');
  const quizCorrect = APP_CONFIG.quizQuestions.filter(
    (q) => state.mission7.selectedOptions[q.id] === q.correctIndex
  ).length;
  const quizScore = Math.round((quizCorrect / APP_CONFIG.quizQuestions.length) * 100);

  const currentLevel =
    [...APP_CONFIG.levels]
      .reverse()
      .find((lvl) => state.points >= lvl.minPoints) || APP_CONFIG.levels[0];

  writeLabelValue(
    'Skor Evaluasi Kuis:',
    `${quizScore} / 100 (${quizCorrect} benar dari ${APP_CONFIG.quizQuestions.length} soal)`
  );
  writeLabelValue(
    'Total Poin, Level & Lencana:',
    `${state.points} poin · Level: ${currentLevel.title} · Lencana (${state.earnedBadges.length}): ${state.earnedBadges.join(', ') || '-'}`
  );

  // Footer
  ensureSpace(16);
  doc.setDrawColor(203, 224, 232);
  doc.line(marginX, y, pageW - marginX, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 101, 119);
  doc.text(
    `Dicetak pada ${printDate} · Media Pembelajaran STEM + Lab Maya Prakarya Kelas VII`,
    marginX,
    y
  );

  const safeName = (state.identity.nama || 'Siswa')
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, '_');
  doc.save(`LKPD_BudiDayaIkan_${safeName}.pdf`);
}
