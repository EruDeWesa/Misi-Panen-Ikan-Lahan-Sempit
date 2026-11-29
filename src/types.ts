export type FishSpecies = 'lele' | 'nila';

export type HealthStatus = 'sehat' | 'waspada' | 'kritis';

export type FontScale = 'normal' | 'large' | 'xl';

export interface StudentIdentity {
  nama: string;
  kelas: string;
  absen: string;
  sekolah: string;
  tanggal: string;
}

export interface SimulationInputs {
  species: FishSpecies;
  volumeLiter: number;
  fishCount: number;
  feedPercent: number;
  aeratorOn: boolean;
}

export interface SimulationOutputs {
  density: number; // ekor/liter
  oxygenMgL: number; // mg/L
  ammoniaMgL: number; // mg/L
  healthScore: number; // 0-100
  status: HealthStatus;
  statusLabel: string;
  survivalEstimatePercent: number;
  feedNote: string;
  advice: string;
}

export interface LabRecord {
  id: string;
  trialNumber: number;
  species: FishSpecies;
  volumeLiter: number;
  fishCount: number;
  feedPercent: number;
  aeratorOn: boolean;
  density: number;
  oxygenMgL: number;
  ammoniaMgL: number;
  healthScore: number;
  status: HealthStatus;
  statusLabel: string;
}

export interface Mission1Answers {
  pertanyaanSiswa: string;
  dugaanAwal: string;
}

export interface Mission2Answers {
  /** Mapping concept key -> selected answer key */
  matching: Record<string, string>;
  completedCheck: boolean;
}

export interface Mission3Answers {
  variabelBebas: string;
  variabelTerikat: string;
  variabelKontrol: string;
  catatanPengamatan: string;
}

export interface Mission4Answers {
  /** Student's calculated density check for trial 1 (ekor/L) */
  hitungPadatTebar1: string;
  hitungVerified: boolean;
  polaHasil: string;
}

export interface Mission5Answers {
  wadahId: string;
  ikanId: string;
  jumlahBenih: number;
  paketPakanId: string;
  komponenTambahan: string[];
  alasanDesain: string;
  prediksiKeberhasilan: string;
}

export interface Mission6Answers {
  kesimpulanHipotesis: string;
  kaitanSehariHari: string;
  refleksiDiri: string;
}

export interface Mission7Answers {
  selectedOptions: Record<number, number>;
  submitted: boolean;
}

export interface AppState {
  currentStep: number;
  unlockedStep: number;
  points: number;
  earnedBadges: string[];
  fontScale: FontScale;
  muted: boolean;
  identity: StudentIdentity;
  mission1: Mission1Answers;
  mission2: Mission2Answers;
  mission3Records: LabRecord[];
  mission3: Mission3Answers;
  mission4: Mission4Answers;
  mission5: Mission5Answers;
  mission6: Mission6Answers;
  mission7: Mission7Answers;
  lastSavedAt: string | null;
}
