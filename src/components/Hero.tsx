import { Hospital, ShieldCheck, Smartphone } from 'lucide-react'
import LiveCard from './LiveCard'
import { APP_DOWNLOAD_ENABLED, Br, MANAGER_URL, RESERVE_URL } from './ui'

const HIGHLIGHTS = [
  { icon: Hospital, text: '전 과정 동행' },
  { icon: Smartphone, text: '실시간 앱 리포트' },
  { icon: ShieldCheck, text: '신뢰할 수 있는 서비스' },
]

export default function Hero({ onAppDownload }: { onAppDownload: () => void }) {
  return (
    <section className="bg-[linear-gradient(160deg,#ffffff_0%,#FFF9E6_60%,#ffffff_100%)] px-5 pb-16 pt-[104px] sm:px-6 md:pb-20 md:pt-[130px] lg:pb-[100px] lg:pt-[140px]">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <span className="mb-6 inline-block rounded-full bg-brand-100 px-[18px] py-1.5 text-[15px] font-bold text-brand-ink md:text-base">
            파주·경기도 병원동행 전문 서비스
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
              className="btn-glow rounded-[14px] bg-brand px-9 py-4 text-center text-lg font-extrabold text-ink shadow-[0_4px_20px_rgba(255,192,17,0.4)] transition-opacity hover:opacity-90 md:text-xl"
            >
              지금 예약하기
            </a>
            {APP_DOWNLOAD_ENABLED ? (
              <button
                onClick={onAppDownload}
                className="btn-glow rounded-[14px] border-none bg-ink px-8 py-4 text-lg font-bold text-white transition-opacity hover:opacity-80 md:text-xl"
              >
                앱 다운로드
              </button>
            ) : (
              <a
                href="#app"
                className="btn-glow rounded-[14px] bg-ink px-8 py-4 text-center text-lg font-bold text-white transition-opacity hover:opacity-80 md:text-xl"
              >
                앱 기능 보기
              </a>
            )}
            <a
              href={MANAGER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow rounded-[14px] border-2 border-[#ddd] px-7 py-[14px] text-center text-lg font-semibold text-[#555] transition-colors hover:border-yellow-400 hover:text-yellow-700 md:text-[19px]"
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

        {/* 오늘 동행 현황 카드 (자동 진행 애니메이션) */}
        <LiveCard />
      </div>
    </section>
  )
}
