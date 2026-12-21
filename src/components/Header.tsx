import { useEffect, useState } from 'react'
import logo from '../assets/navicare-logo.png'
import { APP_DOWNLOAD_ENABLED, NAV_ITEMS, RESERVE_URL } from './ui'

export default function Header({ onAppDownload }: { onAppDownload: () => void }) {
  const [open, setOpen] = useState(false)

  // 데스크톱 폭으로 넓어지면 모바일 메뉴 자동 닫기
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const close = () => mq.matches && setOpen(false)
    mq.addEventListener('change', close)
    return () => mq.removeEventListener('change', close)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#f0f0f0] bg-white/[0.97] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-6 md:py-4">
        <a href="#" className="flex shrink-0 items-center">
          <img src={logo} alt="나비케어 - 스마트 안심 병원동행 서비스" className="h-9 w-auto object-contain md:h-11" />
        </a>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-8">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="text-[17px] font-medium text-[#333] transition-opacity hover:opacity-70">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={RESERVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow rounded-[10px] bg-brand px-[22px] py-2.5 text-[17px] font-bold text-ink transition-opacity hover:opacity-90"
          >
            예약하기
          </a>
          {APP_DOWNLOAD_ENABLED && (
            <button
              onClick={onAppDownload}
              className="btn-glow rounded-[10px] border-2 border-brand bg-transparent px-5 py-[9px] text-[17px] font-semibold text-ink transition-colors hover:bg-yellow-50"
            >
              앱 다운로드
            </button>
          )}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex size-11 flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open}
        >
          <span className={`block h-[2.5px] w-6 rounded-sm bg-[#333] transition-transform ${open ? 'translate-y-[8.5px] rotate-45' : ''}`} />
          <span className={`block h-[2.5px] w-6 rounded-sm bg-[#333] transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-[2.5px] w-6 rounded-sm bg-[#333] transition-transform ${open ? '-translate-y-[8.5px] -rotate-45' : ''}`} />
        </button>
      </div>

      {open && (
        <div className="flex max-h-[calc(100dvh-60px)] flex-col gap-1 overflow-y-auto border-t border-[#f0f0f0] bg-white px-5 py-4 sm:px-6 lg:hidden">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="py-2.5 text-lg font-medium text-[#333]">
              {item.label}
            </a>
          ))}
          <div className={`mt-3 grid gap-3 ${APP_DOWNLOAD_ENABLED ? 'sm:grid-cols-2' : ''}`}>
            <a
              href={RESERVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-glow rounded-[10px] bg-brand p-3 text-center text-lg font-bold text-ink"
            >
              예약하기
            </a>
            {APP_DOWNLOAD_ENABLED && (
              <button
                onClick={() => {
                  setOpen(false)
                  onAppDownload()
                }}
                className="btn-glow w-full rounded-[10px] border-2 border-brand bg-transparent p-[11px] text-center text-lg font-semibold text-ink"
              >
                앱 다운로드
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
