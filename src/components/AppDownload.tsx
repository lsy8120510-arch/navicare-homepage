import { Bell, CalendarCheck, Download, FileText, MessageCircle, Smartphone } from 'lucide-react'
import { APP_STORE_URL, Badge, Br, PLAY_STORE_URL, Section } from './ui'

const STORES = [
  { icon: Smartphone, small: 'Download on the', big: 'App Store', url: APP_STORE_URL },
  { icon: Download, small: 'GET IT ON', big: 'Google Play', url: PLAY_STORE_URL },
]

const PERKS = [
  { icon: Bell, text: '실시간 알림' },
  { icon: FileText, text: '리포트 확인' },
  { icon: MessageCircle, text: '매니저 소통' },
  { icon: CalendarCheck, text: '예약 관리' },
]

export default function AppDownload({ onAppDownload }: { onAppDownload: () => void }) {
  return (
    <Section id="app-download" className="bg-white" inner="max-w-4xl text-center">
      <Badge className="mb-5">나비케어 앱</Badge>
      <h2 className="mb-4 text-[clamp(26px,4vw,48px)] font-black leading-[1.3] tracking-[-0.5px] text-ink">앱으로 더 편리하게 이용하세요</h2>
      <p className="mb-10 text-lg leading-[1.7] text-[#555] md:mb-12 md:text-[21px]">
        실시간 리포트 확인, 예약과 소통을 한 번에.
        <Br /> 나비케어 앱 하나로 모두 해결하세요.
      </p>

      <div className="mx-auto mb-12 flex max-w-sm flex-col gap-4 sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
        {STORES.map((s) => (
          <button
            key={s.big}
            onClick={() => (s.url ? window.open(s.url, '_blank', 'noopener') : onAppDownload())}
            className="btn-glow flex items-center justify-center gap-2.5 rounded-2xl border-none bg-ink px-10 py-[18px] text-white shadow-[0_4px_20px_rgba(0,0,0,0.15)]"
          >
            <s.icon size={28} strokeWidth={1.8} aria-hidden="true" />
            <span className="text-left">
              <span className="block text-[13px] font-medium text-[#aaa]">{s.small}</span>
              <span className="block text-xl font-extrabold">{s.big}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="mx-auto grid max-w-md grid-cols-2 gap-6 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center sm:gap-8">
        {PERKS.map((p) => (
          <div key={p.text} className="flex flex-col items-center gap-2">
            <span className="flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-ink ring-1 ring-brand-100">
              <p.icon size={28} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span className="text-[17px] font-semibold text-[#444] md:text-lg">{p.text}</span>
          </div>
        ))}
      </div>
    </Section>
  )
}
