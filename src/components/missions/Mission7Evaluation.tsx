import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { APP_CONFIG } from '../../config/appConfig';
import { Mission7Answers } from '../../types';
import { BangNilaMascot } from '../BangNilaMascot';

interface Mission7EvaluationProps {
  answers: Mission7Answers;
  onChange: (next: Mission7Answers) => void;
  onBack: () => void;
  onComplete: () => void;
}

export const Mission7Evaluation: React.FC<Mission7EvaluationProps> = ({
  answers,
  onChange,
  onBack,
  onComplete,
}) => {
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const questions = APP_CONFIG.quizQuestions;

  const handleChoose = (qId: number, optionIdx: number) => {
    if (answers.submitted) return;
    onChange({
      ...answers,
      selectedOptions: { ...answers.selectedOptions, [qId]: optionIdx },
    });
    setErrorMsg(null);
  };

  const handleSubmitQuiz = () => {
    const allAnswered = questions.every(
      (q) => answers.selectedOptions[q.id] !== undefined
    );
    if (!allAnswered) {
      setErrorMsg('Jawab seluruh 5 soal pilihan ganda terlebih dahulu sebelum memeriksa skor.');
      return;
    }
    setErrorMsg(null);
    onChange({ ...answers, submitted: true });
  };

  const correctCount = questions.filter(
    (q) => answers.selectedOptions[q.id] === q.correctIndex
  ).length;
  const scorePercent = Math.round((correctCount / questions.length) * 100);

  return (
    <div className="space-y-6">
      <BangNilaMascot
        mood={answers.submitted ? 'excited' : 'happy'}
        message={
          answers.submitted
            ? `Skor Kuis Juragan Ikan kamu: ${scorePercent}/100 (${correctCount} dari ${questions.length} benar). Baca pembahasan di tiap soal agar konsepnya makin menempel!`
            : 'Inilah ujian akhir menjadi Juragan Ikan Muda! Jawab 5 soal berikut dengan cermat berdasarkan pemahaman konsep dan hasil percobaanmu.'
        }
      />

      <div className="bg-white border border-[#CBE0E8] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-[#D97706]">
              Misi 7 · Evaluasi Akhir Pembelajaran
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#0F2938]">
              Kuis Juragan Ikan (5 Soal)
            </h2>
          </div>

          {answers.submitted && (
            <div className="bg-sky-50 border border-sky-200 rounded-xl px-4 py-2 text-right tabular-nums">
              <p className="text-xs text-[#476577]">Skor Akhir Kuis</p>
              <p className="font-mono text-2xl font-bold text-[#0284C7]">
                {scorePercent} / 100
              </p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          {questions.map((q, qIdx) => {
            const picked = answers.selectedOptions[q.id];
            const isCorrect = picked === q.correctIndex;

            return (
              <div
                key={q.id}
                className="bg-[#F4F9FB] border border-[#CBE0E8] rounded-xl p-5 space-y-3"
              >
                <p className="font-semibold text-sm sm:text-base text-[#0F2938]">
                  {qIdx + 1}. {q.question}
                </p>

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = picked === optIdx;
                    const isRightOpt = optIdx === q.correctIndex;

                    let optStyle =
                      'bg-white border-[#CBE0E8] text-[#0F2938] hover:border-[#0284C7]';
                    if (answers.submitted) {
                      if (isRightOpt) {
                        optStyle = 'bg-emerald-50 border-emerald-400 text-emerald-950 font-medium';
                      } else if (isSelected && !isRightOpt) {
                        optStyle = 'bg-red-50 border-red-300 text-red-900';
                      }
                    } else if (isSelected) {
                      optStyle = 'bg-sky-50 border-[#0284C7] text-[#0F2938] font-medium ring-2 ring-[#0284C7]/20';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={answers.submitted}
                        onClick={() => handleChoose(q.id, optIdx)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-center justify-between gap-3 min-h-[44px] ${optStyle}`}
                      >
                        <span>
                          <strong className="font-mono mr-2">
                            {String.fromCharCode(65 + optIdx)}.
                          </strong>
                          {opt}
                        </span>
                        {answers.submitted && isRightOpt && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                        )}
                        {answers.submitted && isSelected && !isRightOpt && (
                          <XCircle className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {answers.submitted && (
                  <div
                    className={`rounded-xl border p-3.5 text-xs sm:text-sm ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-amber-50 border-amber-200 text-amber-950'
                    }`}
                  >
                    <p className="font-bold mb-1">
                      {isCorrect ? 'Jawaban Tepat!' : 'Pembahasan Ilmiah:'}
                    </p>
                    <p>{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {errorMsg && (
          <p
            role="alert"
            className="text-sm font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
          >
            {errorMsg}
          </p>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#CBE0E8] bg-white hover:bg-[#F4F9FB] text-[#0F2938] font-medium min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali</span>
          </button>

          {!answers.submitted ? (
            <button
              type="button"
              onClick={handleSubmitQuiz}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-semibold min-h-[44px]"
            >
              <span>Kirim Jawaban &amp; Lihat Skor</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white font-semibold min-h-[44px]"
            >
              <span>Lihat Rekap &amp; Unduh PDF</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
