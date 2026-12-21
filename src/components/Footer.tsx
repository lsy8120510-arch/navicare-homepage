import logo from '../assets/navicare-logo.png'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { APP_DOWNLOAD_ENABLED, CONTACT, MANAGER_URL, NAV_ITEMS, RESERVE_URL } from './ui'

const CONTACTS = [
  { icon: Phone, text: CONTACT.phone, href: `tel:${CONTACT.phone}` },
  { icon: Mail, text: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Clock, text: CONTACT.hours },
  { icon: MapPin, text: CONTACT.area },
]

export default function Footer({ onAppDownload }: { onAppDownload: () => void }) {
  return (
    <footer className="bg-brand px-5 pb-10 pt-14 text-brand-footer sm:px-6 md:pt-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 grid gap-10 sm:grid-cols-2 md:mb-14 lg:grid-cols-4 lg:gap-12">
          <div className="sm:col-span-2">
            <img src={logo} alt="나비케어 - 스마트 안심 병원동행 서비스" className="mb-4 h-12 w-auto object-contain" />
            <p className="mb-7 text-[17px] leading-[1.7] text-brand-ink md:text-lg">
              병원 가는 길부터 귀가까지,
              <br />
              나비케어가 함께합니다.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={RESERVE_URL} target="_blank" rel="noopener noreferrer" className="btn-glow rounded-[10px] bg-ink px-[22px] py-3 text-[17px] font-bold text-brand">
                예약하기
              </a>
              {APP_DOWNLOAD_ENABLED && (
                <button onClick={onAppDownload} className="btn-glow rounded-[10px] border-none bg-white px-[22px] py-3 text-[17px] font-semibold text-ink">
                  앱 다운로드
                </button>
              )}
              <a href={MANAGER_URL} target="_blank" rel="noopener noreferrer" className="btn-glow rounded-[10px] border border-black/25 px-[22px] py-3 text-[17px] font-semibold text-brand-footer">
                매니저 지원
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-base font-bold tracking-[0.5px] text-ink">서비스</h4>
            <ul className="flex flex-col gap-3">
              {NAV_ITEMS.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="text-[17px] text-brand-ink transition-opacity hover:opacity-70">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-base font-bold tracking-[0.5px] text-ink">연락처</h4>
            <ul className="flex flex-col gap-3">
              {CONTACTS.map((c) => (
                <li key={c.text} className="flex items-center gap-2.5 text-[17px] text-brand-ink">
                  <c.icon size={18} strokeWidth={1.9} className="shrink-0" aria-hidden="true" />
                  {c.href ? (
                    <a href={c.href} className="break-all hover:underline">
                      {c.text}
                    </a>
                  ) : (
                    c.text
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-black/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-brand-ink">© 2024 나비케어. 모든 권리 보유.</p>
          <div className="flex gap-6">
            <a href="#" className="text-[15px] text-brand-ink">개인정보처리방침</a>
            <a href="#" className="text-[15px] text-brand-ink">이용약관</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
