import { Check, Hospital, MapPin, Send, ShieldCheck, Smartphone } from 'lucide-react'
import { APP_DOWNLOAD_ENABLED, Br, MANAGER_URL, RESERVE_URL } from './ui'

const HIGHLIGHTS = [
  { icon: Hospital, text: '전 과정 동행' },
  { icon: Smartphone, text: '실시간 앱 리포트' },
  { icon: ShieldCheck, text: '신뢰할 수 있는 서비스' },
]

const STEPS = [
  { step: '픽업 완료', time: '10:05', done: true },
  { step: '접수 완료', time: '10:22', done: true },
  { step: '진료 대기 중', time: '10:30~', active: true },
  { step: '처방 확인', time: '예정' },
  { step: '안전 귀가', time: '예정' },
] as { step: string; time: string; done?: boolean; active?: boolean }[]

export default function Hero({ onAppDownload }: { onAppDownload: () => void }) {
  return (
    <section className="bg-[linear-gradient(160deg,#ffffff_0%,#FFF9E6_60%,#ffffff_100%)] px-5 pb-16 pt-[104px] sm:px-6 md:pb-20 md:pt-[130px] lg:pb-[100px] lg:pt-[140px]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <span className="mb-6 inline-block rounded-full bg-brand-100 px-[18px] py-1.5 text-[15px] font-bold text-brand-ink md:text-base">
            병원동행 전문 서비스
          </span>
          <h1 className="mb-6 text-[clamp(34px,5vw,58px)] font-black leading-[1.25] tracking-[-1px] text-ink">
            혼자가 아닌,
            <br />
            <span className="text-brand-dark">나비케어</span>와
            <br />
            함께하는 병원길
          </h1>
          <p className="mx-auto mb-9 max-w-xl text-[17px] leading-[1.8] text-[#444] md:text-xl lg:mx-0">
            보호자가 직접 함께하지 못해도 괜찮습니다.
            <Br />
            {' '}나비케어 매니저가 픽업부터 귀가까지 동행하며,
            <Br />
            {' '}모든 과정을 <strong className="font-bold text-ink">앱으로 실시간 전달</strong>해드립니다.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4 lg:justify-start">
            <a
              href={RESERVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[14px] bg-brand px-9 py-4 text-center text-lg font-extrabold text-ink shadow-[0_4px_20px_rgba(255,192,17,0.4)] transition-opacity hover:opacity-90 md:text-xl"
            >
              지금 예약하기
            </a>
            {APP_DOWNLOAD_ENABLED ? (
              <button
                onClick={onAppDownload}
                className="rounded-[14px] border-none bg-ink px-8 py-4 text-lg font-bold text-white transition-opacity hover:opacity-80 md:text-xl"
              >
                앱 다운로드
              </button>
            ) : (
              <a
                href="#app"
                className="rounded-[14px] bg-ink px-8 py-4 text-center text-lg font-bold text-white transition-opacity hover:opacity-80 md:text-xl"
              >
                앱 기능 보기
              </a>
            )}
            <a
              href={MANAGER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[14px] border-2 border-[#ddd] px-7 py-[14px] text-center text-lg font-semibold text-[#555] transition-colors hover:border-yellow-400 hover:text-yellow-700 md:text-[19px]"
            >
              매니저 지원하기
            </a>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 lg:justify-start">
            {HIGHLIGHTS.map((h) => (
              <div key={h.text} className="flex items-center gap-2">
                <h.icon size={22} strokeWidth={1.8} className="text-brand-dark" aria-hidden="true" />
                <span className="text-base font-semibold text-[#555] md:text-[17px]">{h.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 오늘 동행 현황 카드 */}
        <div className="relative flex justify-center">
          <div className="w-full max-w-[380px] rounded-[28px] border border-[#f0f0f0] bg-white p-6 shadow-[0_20px_80px_rgba(0,0,0,0.08)] sm:p-8">
            <div className="mb-5 rounded-2xl bg-brand-50 p-5 sm:p-6">
              <div className="mb-3 flex items-center gap-1.5 text-[15px] font-semibold text-brand-ink">
                <MapPin size={16} strokeWidth={2} aria-hidden="true" /> 오늘 동행 현황
              </div>
              <div className="mb-1.5 text-xl font-extrabold text-ink sm:text-[22px]">서울아산병원 내과</div>
              <div className="mb-3.5 text-base text-[#555]">김영순 님 · 오전 10:30 예약</div>
              <div className="flex items-center gap-2">
                <span className="size-2.5 shrink-0 rounded-full bg-[#22c55e]" />
                <span className="text-[15px] font-semibold text-[#16a34a] sm:text-base">진료 대기 중 · 매니저 동행</span>
              </div>
            </div>

            {STEPS.map((s) => {
              const on = s.done || s.active
              return (
                <div key={s.step} className="flex items-center gap-3 border-b border-[#f5f5f5] py-2.5">
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm ${on ? 'bg-brand' : 'bg-[#f0f0f0] opacity-50'}`}
                  >
                    {s.done ? <Check size={16} strokeWidth={2.6} /> : s.active ? <span className="size-2.5 rounded-full bg-ink" /> : <span className="size-2.5 rounded-full border-2 border-[#999]" />}
                  </span>
                  <span className={`flex-1 text-base sm:text-[17px] ${s.active ? 'font-bold text-ink' : 'font-medium text-[#666]'}`}>
                    {s.step}
                  </span>
                  <span className="text-[15px] text-[#888]">{s.time}</span>
                </div>
              )
            })}

            <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-center text-base font-bold text-ink sm:text-[17px]">
              <Send size={18} strokeWidth={2} aria-hidden="true" /> 보호자에게 실시간 전송 중
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
