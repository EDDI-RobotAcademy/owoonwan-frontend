'use client';

import { useState } from 'react';
import { Paperclip, Send, X } from 'lucide-react';
import { AppLayout } from '@/components';
import { cn } from '@/utils/cn';

const MESSAGES = [
  {
    id: '1',
    role: 'user' as const,
    text: '어깨가 아파서 랫 풀 다운 하기 힘들어요',
    time: '14:23',
  },
  {
    id: '2',
    role: 'consultant' as const,
    text: '어깨 통증이 있으시군요! 광배근을 자극하면서 어깨 부담이 적은 시티드 케이블 로우를 추천드려요 💪',
    time: '14:24',
  },
  {
    id: '3',
    role: 'consultant' as const,
    text: '시티드 케이블 로우는 상체를 고정한 상태에서 진행하기 때문에 어깨에 무리가 덜 가면서도 광배근 자극이 우수합니다.',
    time: '14:24',
  },
];

export function ConsultationView() {
  const [input, setInput] = useState('');
  const [showCurrentExercise, setShowCurrentExercise] = useState(true);

  return (
    <AppLayout>
      <div className="flex flex-col h-[calc(100vh-0px)] max-w-[var(--container-tablet)] mx-auto w-full">
        <header className="flex items-center gap-3 p-4 md:p-5 border-b border-[var(--color-border)] shrink-0">
          <div className="w-10 h-10 min-w-[var(--touch-min)] min-h-[var(--touch-min)] rounded-full bg-gradient-to-br from-[var(--color-accent-start)] to-[var(--color-accent-end)] flex items-center justify-center text-white text-sm font-bold">
            PT
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-white font-semibold text-base md:text-lg">실시간 상담</h1>
            <p className="text-xs text-emerald-400 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden />
              상담 중
            </p>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-5 space-y-4">
          {showCurrentExercise && (
            <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[#1A2A3A] p-4 relative">
              <button
                type="button"
                onClick={() => setShowCurrentExercise(false)}
                className="absolute top-3 right-3 p-1 rounded text-[var(--color-text-muted)] hover:text-white transition-colors"
                aria-label="닫기"
              >
                <X className="w-4 h-4" aria-hidden />
              </button>
              <p className="text-[var(--color-text-muted)] text-xs mb-1">
                현재 운동
              </p>
              <p className="text-white text-sm font-medium">
                랫 풀 다운 3세트 중 1세트
              </p>
            </div>
          )}

          {MESSAGES.map(({ id, role, text, time }) => (
            <div
              key={id}
              className={cn(
                'flex',
                role === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              <div
                className={cn(
                  'max-w-[85%] rounded-[var(--radius-card)] px-4 py-3',
                  role === 'user'
                    ? 'bg-[#2A2A4A] border border-[var(--color-border)]'
                    : 'bg-[#1A3A4A] border border-[var(--color-border)] border-l-4 border-l-[var(--color-accent-start)]'
                )}
              >
                <p className="text-white text-sm leading-relaxed">{text}</p>
                <p
                  className={cn(
                    'text-[var(--color-text-muted)] text-xs mt-1',
                    role === 'user' ? 'text-right' : 'text-left'
                  )}
                >
                  {time}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 md:p-5 border-t border-[var(--color-border)] shrink-0 bg-[#12121F]">
          <div className="flex items-center gap-2 rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg-card)] px-4 py-3 min-h-[var(--touch-min)]">
            <button
              type="button"
              className="p-2 min-w-[var(--touch-min)] min-h-[var(--touch-min)] rounded-lg text-[var(--color-text-muted)] hover:text-white hover:bg-[var(--color-bg-screen)] transition-colors flex items-center justify-center"
              aria-label="첨부"
            >
              <Paperclip className="w-5 h-5" aria-hidden />
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="운동 중 궁금한 점을 입력하세요"
              className="flex-1 min-w-0 bg-transparent text-white text-sm md:text-base placeholder:text-[var(--color-text-muted)] outline-none"
            />
            <button
              type="button"
              className="p-2 min-w-[var(--touch-min)] min-h-[var(--touch-min)] rounded-full text-white bg-[var(--color-accent-start)] hover:opacity-90 transition-opacity flex items-center justify-center"
              aria-label="전송"
            >
              <Send className="w-5 h-5" aria-hidden />
            </button>
          </div>
          <p className="text-center text-[var(--color-text-muted)] text-xs mt-2">
            사진/영상 첨부가 가능합니다
          </p>
        </div>
      </div>
    </AppLayout>
  );
}
