'use client';

import { useState, useEffect } from 'react';
import { Shield, ArrowUp, ChevronRight } from 'lucide-react';
import { cn } from '@/utils/cn';

const SESSION_KEY = 'owoonwan_condition_check';

export type ConditionResult = 'perfect' | 'survey';

export function getConditionCheckDone(): ConditionResult | null {
  if (typeof window === 'undefined') return null;
  const v = sessionStorage.getItem(SESSION_KEY);
  if (v === 'perfect' || v === 'survey') return v;
  return null;
}

export function setConditionCheckDone(result: ConditionResult): void {
  sessionStorage.setItem(SESSION_KEY, result);
}

/** 통증 부위 (문진 더미) */
const PAIN_AREAS = [
  '어깨관절',
  '어깨 앞',
  '승모근',
  '팔꿈치',
  '무릎',
  '목',
  '허리',
  '고관절',
  '날개뼈',
  '발목',
  '골반',
  '허벅지',
  '종아리',
  '햄스트링',
  '기타',
];

/** 세부 통증 유형 */
const PAIN_TYPES = ['찝힘', '뻐근함', '근육통', '붓기', '찌르는 통증', '기타'];

export interface ConditionCheckModalProps {
  open: boolean;
  onCompletePerfect: () => void;
  onCompleteSurvey: () => void;
}

export function ConditionCheckModal({
  open,
  onCompletePerfect,
  onCompleteSurvey,
}: ConditionCheckModalProps) {
  const [step, setStep] = useState<'1tap' | 'survey'>('1tap');
  const [surveyStep, setSurveyStep] = useState(0);
  const [conditionScore, setConditionScore] = useState(5);
  const [painAreas, setPainAreas] = useState<string[]>([]);
  const [painType, setPainType] = useState<string | null>(null);
  const [painLevel, setPainLevel] = useState(3);

  useEffect(() => {
    if (open) {
      setStep('1tap');
      setSurveyStep(0);
      setConditionScore(5);
      setPainAreas([]);
      setPainType(null);
      setPainLevel(3);
    }
  }, [open]);

  const togglePainArea = (area: string) => {
    setPainAreas((prev) =>
      prev.includes(area) ? prev.filter((a) => a !== area) : [...prev, area]
    );
  };

  const handlePerfect = () => {
    onCompletePerfect();
  };

  const handleDiscomfort = () => {
    setStep('survey');
    setSurveyStep(0);
  };

  const handleSurveyNext = () => {
    if (surveyStep < 3) setSurveyStep((s) => s + 1);
    else {
      onCompleteSurvey();
    }
  };

  const handleBackTo1Tap = () => {
    setStep('1tap');
    setSurveyStep(0);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4">
      {/* Non-dismissible overlay */}
      <div
        className="absolute inset-0 bg-black/70"
        aria-hidden
        style={{ touchAction: 'none' }}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="condition-modal-title"
        className="relative w-full max-w-lg bg-[#1C1C2E] rounded-t-3xl sm:rounded-2xl shadow-2xl animate-in slide-in-from-bottom duration-300 max-h-[90vh] flex flex-col"
      >
        {step === '1tap' ? (
          <>
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-[var(--color-text-muted)]/50" />
            </div>
            <p className="text-center text-[var(--color-text-muted)] text-xs px-4 flex items-center justify-center gap-1.5">
              <Shield className="w-3.5 h-3.5" aria-hidden />
              운동 시작 전 필수 확인
            </p>
            <div className="px-5 pt-2 pb-6">
              <h2
                id="condition-modal-title"
                className="text-white text-xl font-bold text-center"
              >
                오늘 컨디션 어떠세요?
              </h2>
              <p className="text-[var(--color-text-muted)] text-sm text-center mt-1">
                신체 상태에 맞는 최적의 루틴으로 안전하게 조정해 드려요
              </p>
              <div className="flex flex-col gap-3 mt-6">
                <button
                  type="button"
                  onClick={handlePerfect}
                  className="w-full flex items-center justify-center gap-2 py-4 min-h-[72px] rounded-[var(--radius-button)] font-bold text-white bg-gradient-to-r from-[var(--color-accent-start)] to-[#0080FF] shadow-lg hover:opacity-95 transition-opacity"
                >
                  👍 완벽해요 · 바로 시작할게요!
                  <ArrowUp className="w-5 h-5 shrink-0" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={handleDiscomfort}
                  className="w-full flex items-center justify-center gap-2 py-4 min-h-[72px] rounded-[var(--radius-button)] font-semibold text-white border-2 border-[var(--color-accent-end)] bg-transparent hover:bg-[var(--color-accent-end)]/10 transition-colors"
                >
                  🤕 불편한 곳이 있어요 · 안전하게 조정할게요
                  <ChevronRight className="w-5 h-5 shrink-0" aria-hidden />
                </button>
              </div>
              <p className="text-[var(--color-text-muted)] text-xs text-center mt-4">
                * 입력하신 컨디션 정보는 맞춤 루틴 제공 목적으로만 사용됩니다
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--color-border)]">
              <button
                type="button"
                onClick={surveyStep === 0 ? handleBackTo1Tap : () => setSurveyStep((s) => s - 1)}
                className="text-[var(--color-text-muted)] text-sm hover:text-white flex items-center gap-1"
              >
                ← {surveyStep === 0 ? '이전' : '뒤로'}
              </button>
              <span className="text-[var(--color-text-muted)] text-xs">
                {surveyStep + 1}/4
              </span>
            </div>
            <div className="overflow-y-auto flex-1 px-5 py-5">
              {surveyStep === 0 && (
                <div>
                  <h3 className="text-white font-bold text-base mb-3">
                    전반적인 컨디션은 어떠세요?
                  </h3>
                  <div className="flex justify-between text-xs text-[var(--color-text-muted)] mb-2">
                    <span>😫 매우 나쁨</span>
                    <span>😐 보통</span>
                    <span>😄 최고</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={10}
                    value={conditionScore}
                    onChange={(e) => setConditionScore(Number(e.target.value))}
                    className="w-full h-2 rounded-full appearance-none bg-[var(--color-border)] accent-[var(--color-accent-start)]"
                  />
                  <p className="text-center text-[var(--color-accent-start)] text-3xl font-bold mt-2">
                    {conditionScore}
                  </p>
                </div>
              )}

              {surveyStep === 1 && (
                <div>
                  <h3 className="text-white font-bold text-base mb-3">
                    불편한 부위를 모두 선택해주세요
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {PAIN_AREAS.map((area) => (
                      <button
                        key={area}
                        type="button"
                        onClick={() => togglePainArea(area)}
                        className={cn(
                          'px-4 py-2.5 rounded-xl text-sm font-medium min-h-[44px] transition-all',
                          painAreas.includes(area)
                            ? 'bg-[#2A1A4E] border-2 border-[var(--color-accent-end)] text-white'
                            : 'border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-text-muted)]'
                        )}
                      >
                        {area}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {surveyStep === 2 && (
                <div>
                  <h3 className="text-white font-bold text-base mb-3">
                    어떤 통증인가요?
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {PAIN_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setPainType(type)}
                        className={cn(
                          'px-4 py-2.5 rounded-xl text-sm font-medium min-h-[44px] transition-all',
                          painType === type
                            ? 'bg-[var(--color-accent-end)] text-white'
                            : 'border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-text-muted)]'
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {surveyStep === 3 && (
                <div>
                  <h3 className="text-white font-bold text-base mb-3">
                    통증 강도 (0=없음, 10=매우 심함)
                  </h3>
                  <input
                    type="range"
                    min={0}
                    max={10}
                    value={painLevel}
                    onChange={(e) => setPainLevel(Number(e.target.value))}
                    className="w-full h-2 rounded-full appearance-none bg-[var(--color-border)] accent-red-500"
                  />
                  <p className="text-center text-red-400 text-2xl font-bold mt-2">
                    {painLevel}
                  </p>
                </div>
              )}
            </div>
            <div className="p-5 border-t border-[var(--color-border)]">
              <button
                type="button"
                onClick={handleSurveyNext}
                className="w-full flex items-center justify-center gap-2 py-4 min-h-[var(--touch-min)] rounded-[var(--radius-button)] font-semibold text-white bg-gradient-to-r from-[var(--color-accent-start)] to-[var(--color-accent-end)] shadow-lg hover:opacity-95"
              >
                {surveyStep < 3 ? '다음' : '추천 운동 확인하기'} →
              </button>
              {surveyStep === 3 && (
                <p className="text-[var(--color-text-muted)] text-xs text-center mt-2">
                  본 추천은 의료 행위가 아닙니다. 심각한 통증은 전문의와 상담하세요.
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
