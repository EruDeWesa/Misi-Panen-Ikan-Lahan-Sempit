import { SimulationInputs, SimulationOutputs } from '../types';

/**
 * MODEL ILMIAH SIMULASI LAB MAYA (SMP KELAS VII)
 * --------------------------------------------------------------------------
 * 1. Padat Tebar (D):
 *    D = Jumlah Benih (N) / Volume Air (V)  [satuan: ekor/liter]
 *
 * 2. Oksigen Terlarut / Dissolved Oxygen (DO):
 *    - DO dasar (tanpa beban ikan, suhu asumsi 27 °C):
 *      * Aerator AKTIF : 7.8 mg/L
 *      * Aerator MATI  : 5.5 mg/L (difusi alami permukaan air)
 *    - Penurunan DO sebanding dengan padat tebar (respirasi ikan) dan
 *      kelebihan pakan di atas 3.5% bobot tubuh (dekomposisi sisa pakan).
 *    - Faktor spesies (k_ikan): Lele = 1.85, Nila = 2.45 (Nila lebih sensitif
 *      terhadap oksigen terlarut dibanding lele yang punya organ arborescent).
 *
 * 3. Amonia / NH3 (mg/L):
 *    - Sumber amonia berasal dari ekskresi metabolisme ikan (sebanding D * P)
 *      dan pembusukan sisa pakan berlebih (jika P > 3.5%).
 *    - Aerator membantu sirkulasi & oksidasi amonia ringan (faktor 0.82).
 *
 * 4. Skor Kesehatan (0-100) & Status:
 *    - Menggabungkan kecukupan DO terhadap ambang spesies, keamanan kadar
 *      amonia (< 0.10 aman, 0.10-0.25 waspada, > 0.25 kritis), kepadatan
 *      ruang gerak, dan kecukupan pakan (jika < 2% ikan kurang gizi).
 */
export function runAquacultureSimulation(
  input: SimulationInputs
): SimulationOutputs {
  const { species, volumeLiter, fishCount, feedPercent, aeratorOn } = input;

  // 1. Padat tebar (ekor/liter)
  const density = Number((fishCount / volumeLiter).toFixed(2));

  // 2. Oksigen Terlarut (mg/L)
  const baseDo = aeratorOn ? 7.8 : 5.5;
  const speciesOxygenFactor = species === 'nila' ? 2.45 : 1.85;
  const excessFeed = Math.max(0, feedPercent - 3.5);
  const feedOxygenDemand = excessFeed * (0.28 + 0.18 * density);
  const rawDo = baseDo - speciesOxygenFactor * density - feedOxygenDemand;
  const oxygenMgL = Number(Math.max(0.8, Math.min(8.5, rawDo)).toFixed(2));

  // 3. Amonia NH3 (mg/L)
  const aeratorAmmoniaFactor = aeratorOn ? 0.82 : 1.0;
  const metabolicAmmonia = 0.038 * density + 0.014 * density * feedPercent;
  const decayAmmonia = 0.052 * Math.pow(excessFeed, 1.35);
  const rawAmmonia = (metabolicAmmonia + decayAmmonia) * aeratorAmmoniaFactor;
  const ammoniaMgL = Number(Math.max(0.01, Math.min(0.85, rawAmmonia)).toFixed(3));

  // 4. Evaluasi Kesehatan Berdasarkan Ambang Spesies
  const minSafeDo = species === 'nila' ? 4.5 : 3.0;
  const maxSafeDensity = species === 'nila' ? 0.45 : 0.85;

  let score = 100;

  // Penalti Oksigen
  if (oxygenMgL < minSafeDo) {
    const deficit = minSafeDo - oxygenMgL;
    score -= deficit * (species === 'nila' ? 28 : 22);
  }

  // Penalti Amonia
  if (ammoniaMgL > 0.1) {
    const excessAmmonia = ammoniaMgL - 0.1;
    score -= excessAmmonia * 175;
  }

  // Penalti Kepadatan Berlebih
  if (density > maxSafeDensity) {
    const excessDensity = density - maxSafeDensity;
    score -= excessDensity * 28;
  }

  // Penalti Pakan Kurang atau Berlebih
  let feedNote = 'Takaran pakan berada di kisaran optimal (3–4% bobot tubuh/hari).';
  if (feedPercent < 2.0) {
    score -= (2.0 - feedPercent) * 14;
    feedNote = 'Takaran pakan terlalu sedikit (< 2%); ikan rentan lapar dan lambat tumbuh.';
  } else if (feedPercent > 4.0) {
    score -= (feedPercent - 4.0) * 8;
    feedNote = 'Takaran pakan berlebih (> 4%); sisa pelet membusuk menaikkan amonia!';
  }

  const healthScore = Math.round(Math.max(5, Math.min(100, score)));

  let status: SimulationOutputs['status'] = 'sehat';
  let statusLabel = 'SEHAT & LINCAH';
  if (healthScore < 50 || oxygenMgL < minSafeDo - 1.0 || ammoniaMgL > 0.25) {
    status = 'kritis';
    statusLabel = 'STRES BERAT / KRITIS';
  } else if (healthScore < 78 || oxygenMgL < minSafeDo || ammoniaMgL > 0.1) {
    status = 'waspada';
    statusLabel = 'WASPADA / MULAI STRES';
  }

  const survivalEstimatePercent = Math.round(
    Math.max(25, Math.min(98, 35 + healthScore * 0.63))
  );

  // Saran kontekstual Bang Nila
  let advice = 'Kondisi kolam sangat baik! Pertahankan padat tebar, aerasi, dan pakan terukur.';
  if (status !== 'sehat') {
    const issues: string[] = [];
    if (density > maxSafeDensity) {
      issues.push(
        `padat tebar (${density} ekor/L) terlalu rapat untuk ${species === 'nila' ? 'nila' : 'lele'}`
      );
    }
    if (oxygenMgL < minSafeDo) {
      issues.push(
        aeratorOn
          ? 'oksigen terlarut masih kurang (kurangi jumlah benih atau perbesar volume air)'
          : 'oksigen rendah (coba nyalakan aerator)'
      );
    }
    if (ammoniaMgL > 0.1) {
      issues.push('amonia mulai tinggi (kurangi pakan berlebih atau tambah volume air)');
    }
    if (feedPercent < 2.0) {
      issues.push('pakan kurang dari kebutuhan minimal (naikkan ke ± 3%)');
    }
    advice =
      issues.length > 0
        ? `Perhatian: ${issues.join('; ')}.`
        : 'Kondisi air mulai tidak stabil, sesuaikan volume air atau jumlah benih.';
  }

  return {
    density,
    oxygenMgL,
    ammoniaMgL,
    healthScore,
    status,
    statusLabel,
    survivalEstimatePercent,
    feedNote,
    advice,
  };
}
