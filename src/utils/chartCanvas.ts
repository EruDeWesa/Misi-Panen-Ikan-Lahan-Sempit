import { LabRecord } from '../types';

/**
 * Menggambar grafik batang & garis sederhana hubungan Padat Tebar,
 * Oksigen Terlarut (DO), dan Skor Kesehatan pada elemen <canvas>.
 * Digunakan di Misi 4 dan saat ekspor PDF.
 */
export function drawLabChartOnCanvas(
  canvas: HTMLCanvasElement,
  records: LabRecord[]
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = canvas.width;
  const height = canvas.height;

  // Latar belakang putih bersih
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);

  if (records.length === 0) {
    ctx.fillStyle = '#64748B';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Belum ada data simulasi untuk digambarkan.', width / 2, height / 2);
    return;
  }

  const padLeft = 64;
  const padRight = 64;
  const padTop = 52;
  const padBottom = 64;
  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  // Judul grafik
  ctx.fillStyle = '#0F2938';
  ctx.font = 'bold 15px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    'Grafik Data Simulasi: Padat Tebar, Oksigen (DO), dan Kesehatan Ikan',
    padLeft,
    24
  );

  // Legenda
  ctx.font = '12px "DM Sans", sans-serif';
  // Bar Kesehatan
  ctx.fillStyle = '#0EA5E9';
  ctx.fillRect(padLeft, 33, 12, 10);
  ctx.fillStyle = '#334155';
  ctx.fillText('Skor Kesehatan (0–100%)', padLeft + 18, 42);

  // Garis Oksigen DO
  ctx.strokeStyle = '#059669';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(padLeft + 195, 38);
  ctx.lineTo(padLeft + 215, 38);
  ctx.stroke();
  ctx.fillStyle = '#059669';
  ctx.beginPath();
  ctx.arc(padLeft + 205, 38, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#334155';
  ctx.fillText('Oksigen DO (mg/L)', padLeft + 221, 42);

  // Garis Amonia x100 untuk visibilitas skala kanan
  ctx.strokeStyle = '#D97706';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(padLeft + 355, 38);
  ctx.lineTo(padLeft + 375, 38);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#334155';
  ctx.fillText('Padat Tebar (ekor/L)', padLeft + 381, 42);

  // Grid horizontal (0, 25, 50, 75, 100%)
  ctx.strokeStyle = '#E2E8F0';
  ctx.lineWidth = 1;
  ctx.font = '11px "JetBrains Mono", monospace';
  for (let i = 0; i <= 4; i++) {
    const ratio = i / 4;
    const y = padTop + chartH - ratio * chartH;
    ctx.beginPath();
    ctx.moveTo(padLeft, y);
    ctx.lineTo(padLeft + chartW, y);
    ctx.stroke();

    // Sumbu Y Kiri (Kesehatan %)
    ctx.fillStyle = '#475569';
    ctx.textAlign = 'right';
    ctx.fillText(`${Math.round(ratio * 100)}%`, padLeft - 8, y + 4);

    // Sumbu Y Kanan (DO 0-8 mg/L)
    ctx.textAlign = 'left';
    ctx.fillStyle = '#059669';
    ctx.fillText(`${(ratio * 8).toFixed(1)} mg/L`, padLeft + chartW + 8, y + 4);
  }

  // Garis sumbu utama
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padLeft, padTop);
  ctx.lineTo(padLeft, padTop + chartH);
  ctx.lineTo(padLeft + chartW, padTop + chartH);
  ctx.stroke();

  const count = records.length;
  const slotW = chartW / count;
  const barW = Math.min(48, slotW * 0.45);

  const doPoints: { x: number; y: number; val: number }[] = [];
  const densityPoints: { x: number; y: number; val: number }[] = [];

  const maxDensityScale = Math.max(
    2.0,
    ...records.map((r) => Math.ceil(r.density * 2) / 2)
  );

  records.forEach((rec, idx) => {
    const centerX = padLeft + slotW * idx + slotW / 2;
    const barH = (rec.healthScore / 100) * chartH;
    const barY = padTop + chartH - barH;

    // Warna bar sesuai status
    ctx.fillStyle =
      rec.status === 'sehat'
        ? '#0EA5E9'
        : rec.status === 'waspada'
          ? '#F59E0B'
          : '#EF4444';
    ctx.fillRect(centerX - barW / 2, barY, barW, barH);

    // Label angka di atas bar
    ctx.fillStyle = '#0F2938';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${rec.healthScore}%`, centerX, Math.max(padTop + 12, barY - 6));

    // Label sumbu X
    ctx.fillStyle = '#334155';
    ctx.font = 'bold 11px "DM Sans", sans-serif';
    ctx.fillText(`Uji ${rec.trialNumber}`, centerX, padTop + chartH + 18);
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillStyle = '#64748B';
    ctx.fillText(
      `${rec.density} ekor/L`,
      centerX,
      padTop + chartH + 34
    );
    ctx.fillText(
      `${rec.species === 'lele' ? 'Lele' : 'Nila'} · ${rec.aeratorOn ? 'Aer On' : 'No Aer'}`,
      centerX,
      padTop + chartH + 48
    );

    const doY = padTop + chartH - Math.min(1, rec.oxygenMgL / 8) * chartH;
    doPoints.push({ x: centerX, y: doY, val: rec.oxygenMgL });

    const densY =
      padTop + chartH - Math.min(1, rec.density / maxDensityScale) * chartH;
    densityPoints.push({ x: centerX, y: densY, val: rec.density });
  });

  // Garis DO (hijau)
  if (doPoints.length > 0) {
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    doPoints.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.stroke();

    doPoints.forEach((pt) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#059669';
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  }

  // Garis Padat Tebar (oranye putus-putus)
  if (densityPoints.length > 0) {
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    densityPoints.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.stroke();
    ctx.setLineDash([]);

    densityPoints.forEach((pt) => {
      ctx.fillStyle = '#D97706';
      ctx.fillRect(pt.x - 3.5, pt.y - 3.5, 7, 7);
    });
  }
}
