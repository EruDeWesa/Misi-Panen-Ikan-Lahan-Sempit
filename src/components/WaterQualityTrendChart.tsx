import React, { useEffect, useRef, useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from 'recharts';
import { Activity, Pause, Play, RotateCcw } from 'lucide-react';
import { FishSpecies } from '../types';

interface TrendPoint {
  tick: number;
  label: string;
  oxygenMgL: number;
  ammoniaMgL: number;
}

interface WaterQualityTrendChartProps {
  targetOxygen: number;
  targetAmmonia: number;
  species: FishSpecies;
}

export const WaterQualityTrendChart: React.FC<WaterQualityTrendChartProps> = ({
  targetOxygen,
  targetAmmonia,
  species,
}) => {
  const [isStreaming, setIsStreaming] = useState(true);
  const tickCounterRef = useRef(6);
  const targetRef = useRef({ do: targetOxygen, nh3: targetAmmonia });

  useEffect(() => {
    targetRef.current = { do: targetOxygen, nh3: targetAmmonia };
  }, [targetOxygen, targetAmmonia]);

  const buildInitialSeries = (doVal: number, nh3Val: number): TrendPoint[] => {
    return Array.from({ length: 6 }).map((_, idx) => ({
      tick: idx + 1,
      label: `t${idx + 1}`,
      oxygenMgL: doVal,
      ammoniaMgL: nh3Val,
    }));
  };

  const [series, setSeries] = useState<TrendPoint[]>(() =>
    buildInitialSeries(targetOxygen, targetAmmonia)
  );

  // Perbarui titik terbaru segera saat parameter berubah agar responsif
  useEffect(() => {
    setSeries((prev) => {
      const last = prev[prev.length - 1];
      if (!last) return buildInitialSeries(targetOxygen, targetAmmonia);
      const nextTick = tickCounterRef.current + 1;
      tickCounterRef.current = nextTick;
      const nextDo = Number((last.oxygenMgL + (targetOxygen - last.oxygenMgL) * 0.55).toFixed(2));
      const nextNh3 = Number((last.ammoniaMgL + (targetAmmonia - last.ammoniaMgL) * 0.55).toFixed(3));
      const updated = [
        ...prev,
        {
          tick: nextTick,
          label: `t${nextTick}`,
          oxygenMgL: nextDo,
          ammoniaMgL: nextNh3,
        },
      ];
      return updated.slice(-18);
    });
  }, [targetOxygen, targetAmmonia]);

  // Streaming interval real-time setiap 1,3 detik menuju kondisi kesetimbangan simulasi
  useEffect(() => {
    if (!isStreaming) return;
    const interval = window.setInterval(() => {
      setSeries((prev) => {
        const last = prev[prev.length - 1];
        const tDo = targetRef.current.do;
        const tNh3 = targetRef.current.nh3;
        const nextTick = tickCounterRef.current + 1;
        tickCounterRef.current = nextTick;

        // Fluktuasi mikro alami kecil agar kurva terasa hidup namun tetap akurat ke target
        const wave = Math.sin(nextTick * 0.9);
        const curDo = last ? last.oxygenMgL : tDo;
        const curNh3 = last ? last.ammoniaMgL : tNh3;

        const steppedDo = curDo + (tDo - curDo) * 0.45 + wave * 0.04;
        const steppedNh3 = curNh3 + (tNh3 - curNh3) * 0.45 + wave * 0.002;

        const clampedDo = Number(Math.max(0.5, Math.min(9.0, steppedDo)).toFixed(2));
        const clampedNh3 = Number(Math.max(0.005, Math.min(0.9, steppedNh3)).toFixed(3));

        return [
          ...prev,
          {
            tick: nextTick,
            label: `t${nextTick}`,
            oxygenMgL: clampedDo,
            ammoniaMgL: clampedNh3,
          },
        ].slice(-18);
      });
    }, 1300);

    return () => window.clearInterval(interval);
  }, [isStreaming]);

  const handleResetSeries = () => {
    tickCounterRef.current = 6;
    setSeries(buildInitialSeries(targetOxygen, targetAmmonia));
  };

  const minSafeDo = species === 'nila' ? 4.5 : 3.0;

  return (
    <div className="bg-white border border-[#CBE0E8] rounded-2xl p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#0284C7]" aria-hidden="true" />
          <div>
            <h3 className="font-display text-sm sm:text-base font-bold text-[#0F2938]">
              Tren Real-Time Oksigen (DO) &amp; Amonia (NH₃)
            </h3>
            <p className="text-[11px] text-[#476577]">
              Pantau pergeseran kualitas air (data simulasi) saat slider diubah
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsStreaming((p) => !p)}
            aria-label={isStreaming ? 'Jeda pemantauan grafik' : 'Lanjutkan pemantauan grafik'}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#CBE0E8] bg-[#F4F9FB] hover:bg-[#E6F2F6] text-xs font-semibold text-[#0F2938] min-h-[36px] whitespace-nowrap"
          >
            {isStreaming ? (
              <>
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Jeda</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Lanjut</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleResetSeries}
            aria-label="Atur ulang grafik tren"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#CBE0E8] bg-white hover:bg-[#F4F9FB] text-xs font-semibold text-[#476577] min-h-[36px] whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="w-full h-56 sm:h-64" role="region" aria-label="Grafik tren real-time oksigen dan amonia">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={series} margin={{ top: 8, right: 8, left: -14, bottom: 2 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 11, fill: '#476577' }}
              stroke="#94A3B8"
            />
            <YAxis
              yAxisId="do"
              domain={[0, 9]}
              tick={{ fontSize: 11, fill: '#0284C7' }}
              stroke="#0284C7"
              unit=" mg"
            />
            <YAxis
              yAxisId="nh3"
              orientation="right"
              domain={[0, 0.9]}
              tick={{ fontSize: 11, fill: '#D97706' }}
              stroke="#D97706"
              unit=" mg"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                borderColor: '#CBE0E8',
                borderRadius: '10px',
                fontSize: '12px',
              }}
              formatter={(value, name) => {
                const label = String(name ?? '');
                const formatted = value ?? '-';
                if (label.includes('Oksigen')) return [`${formatted} mg/L`, 'Oksigen (DO)'];
                return [`${formatted} mg/L`, 'Amonia (NH₃)'];
              }}
              labelFormatter={(lbl) => `Waktu Simulasi: ${lbl}`}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />

            <ReferenceLine
              yAxisId="do"
              y={minSafeDo}
              stroke="#0284C7"
              strokeDasharray="4 4"
              label={{
                value: `Min DO ${species === 'nila' ? 'Nila' : 'Lele'} (${minSafeDo} mg/L)`,
                position: 'insideTopLeft',
                fill: '#0369A1',
                fontSize: 10,
              }}
            />
            <ReferenceLine
              yAxisId="nh3"
              y={0.1}
              stroke="#D97706"
              strokeDasharray="4 4"
              label={{
                value: 'Batas Aman NH₃ (0,10 mg/L)',
                position: 'insideBottomRight',
                fill: '#B45309',
                fontSize: 10,
              }}
            />

            <Line
              yAxisId="do"
              type="monotone"
              dataKey="oxygenMgL"
              name="Oksigen Terlarut / DO (mg/L)"
              stroke="#0284C7"
              strokeWidth={2.5}
              dot={{ r: 2.5, fill: '#0284C7' }}
              activeDot={{ r: 5 }}
              isAnimationActive={false}
            />
            <Line
              yAxisId="nh3"
              type="monotone"
              dataKey="ammoniaMgL"
              name="Amonia / NH₃ (mg/L)"
              stroke="#D97706"
              strokeWidth={2.5}
              dot={{ r: 2.5, fill: '#D97706' }}
              activeDot={{ r: 5 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#476577] pt-1 border-t border-slate-100 tabular-nums">
        <span>
          Garis Biru: Oksigen DO (semakin tinggi semakin baik, min.{' '}
          <strong className="text-[#0284C7]">{minSafeDo} mg/L</strong>)
        </span>
        <span>
          Garis Oranye: Amonia NH₃ (upayakan di bawah{' '}
          <strong className="text-[#D97706]">0,10 mg/L</strong>)
        </span>
      </div>
    </div>
  );
};
