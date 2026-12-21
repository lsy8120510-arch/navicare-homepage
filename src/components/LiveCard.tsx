import { useEffect, useState } from 'react'
import { Check, FileHeart, MapPin, Send } from 'lucide-react'

/** 히어로 '오늘 동행 현황' 카드: 픽업 → 귀가까지 단계가 자동으로 진행되는 데모 애니메이션 */
const STEPS = [
  { step: '픽업', time: '10:05', doing: '픽업 이동 중' },
  { step: '접수', time: '10:22', doing: '접수 진행 중' },
  { step: '진료', time: '10:30', doing: '진료 대기 중' },
  { step: '처방', time: '11:05', doing: '처방 확인 중' },
  { step: '귀가', time: '11:40', doing: '안전 귀가 중' },
]
const DONE = STEPS.length

export default function LiveCard() {
  const [cur, setCur] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setCur((c) => (c >= DONE ? 0 : c + 1)), cur >= DONE ? 3200 : 2000)
    return () => clearTimeout(t)
  }, [cur])

  const finished = cur >= DONE
  const status = finished ? '귀가 완료 · 케어 리포트 전송' : `${STEPS[cur].doing} · 매니저 동행`

  return (
    <div className="relative flex justify-center">
      <div className="w-full max-w-[380px] rounded-[28px] border border-[#f0f0f0] bg-white p-6 shadow-[0_20px_80px_rgba(0,0,0,0.08)] sm:p-8">
        <div className="mb-5 rounded-2xl bg-brand-50 p-5 sm:p-6">
          <div className="mb-3 flex items-center justify-between text-[15px] font-semibold text-brand-ink">
            <span className="flex items-center gap-1.5">
              <MapPin size={16} strokeWidth={2} aria-hidden="true" /> 오늘 동행 현황
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 text-xs font-bold text-[#ef4444] ring-1 ring-[#fee2e2]">
              <span className="live-dot size-1.5 rounded-full bg-[#ef4444]" /> LIVE
            </span>
          </div>
          <div className="mb-1.5 text-xl font-extrabold text-ink sm:text-[22px]">서울아산병원 내과</div>
          <div className="mb-3.5 text-base text-[#555]">김영순 님 · 오전 10:30 예약</div>
          <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-white">
            <div className="h-full rounded-full bg-brand transition-[width] duration-700 ease-out" style={{ width: `${(cur / DONE) * 100}%` }} />
          </div>
          <div className="flex items-center gap-2" aria-live="polite">
            <span className="live-dot size-2.5 shrink-0 rounded-full bg-[#22c55e]" />
            <span key={status} className="fade-in text-[15px] font-semibold text-[#16a34a] sm:text-base">
              {status}
            </span>
          </div>
        </div>

        {STEPS.map((s, i) => {
          const done = i < cur
          const active = i === cur
          return (
            <div key={s.step} className="flex items-center gap-3 border-b border-[#f5f5f5] py-2.5">
              <span
                className={`relative flex size-8 shrink-0 items-center justify-center rounded-full text-sm transition-colors duration-500 ${
                  done || active ? 'bg-brand' : 'bg-[#f0f0f0]'
                }`}
              >
                {active && <span className="ping-ring absolute inset-0 rounded-full bg-brand" />}
                {done ? (
                  <Check size={16} strokeWidth={2.6} className="pop-in" />
                ) : active ? (
                  <span className="relative size-2.5 rounded-full bg-ink" />
                ) : (
                  <span className="size-2.5 rounded-full border-2 border-[#bbb]" />
                )}
              </span>
              <span
                className={`flex-1 text-base transition-colors duration-500 sm:text-[17px] ${
                  active ? 'font-bold text-ink' : done ? 'font-medium text-[#444]' : 'font-medium text-[#aaa]'
                }`}
              >
                {done ? `${s.step} 완료` : active ? s.doing : s.step}
              </span>
              <span className={`text-[15px] tabular-nums ${done || active ? 'text-[#888]' : 'text-[#bbb]'}`}>
                {done ? s.time : active ? `${s.time}~` : '예정'}
              </span>
            </div>
          )
        })}

        <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-center text-base font-bold text-ink sm:text-[17px]">
          {finished ? (
            <span key="done" className="fade-in flex items-center gap-2">
              <FileHeart size={18} strokeWidth={2} aria-hidden="true" /> 케어 리포트 전송 완료
            </span>
          ) : (
            <span key="send" className="fade-in flex items-center gap-2">
              <Send size={18} strokeWidth={2} className="send-fly" aria-hidden="true" /> 보호자에게 실시간 전송 중
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
