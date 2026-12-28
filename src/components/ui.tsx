import type { ComponentType, ReactNode, SVGProps } from 'react'

export const RESERVE_URL = 'https://form.naver.com/response/OsvT6O5P33'
export const MANAGER_URL = 'https://form.naver.com/response/05H3bGb22y4WhuHhLdKwJw'

/**
 * 앱 다운로드 노출 스위치
 * 앱 마켓 출시 후 true 로 바꾸면 헤더·히어로·푸터의 '앱 다운로드' 버튼과
 * 앱 다운로드 섹션이 다시 나타납니다. 스토어 주소도 함께 넣어 주세요.
 */
export const APP_DOWNLOAD_ENABLED = false
export const APP_STORE_URL = ''
export const PLAY_STORE_URL = ''

export const CONTACT = {
  phone: '010-3001-3396',
  email: 'flod202411@gmail.com',
  hours: '평일 09:00~18:00',
  area: '경기도 파주',
}

export const NAV_ITEMS = [
  { label: '서비스 소개', href: '#service' },
  { label: '이용 대상', href: '#audience' },
  { label: '이용 절차', href: '#process' },
  { label: '앱 소개', href: '#app' },
  { label: '매니저 모집', href: '#manager' },
  { label: '이용 요금', href: '#pricing' },
]

/** 섹션 상단의 노란 알약 라벨 */
export function Badge({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block rounded-full bg-brand-100 px-4 py-[5px] text-sm font-bold text-brand-ink md:text-[15px] ${className}`}
    >
      {children}
    </span>
  )
}

/** 섹션 공통 래퍼: 모바일 64px → 데스크톱 100px 여백 */
export function Section({
  id,
  className = '',
  inner = 'max-w-6xl',
  children,
}: {
  id?: string
  className?: string
  inner?: string
  children: ReactNode
}) {
  return (
    <section id={id} className={`px-5 py-16 sm:px-6 md:py-20 lg:py-[100px] ${className}`}>
      <div className={`mx-auto ${inner}`}>{children}</div>
    </section>
  )
}

/** 가운데 정렬 섹션 제목 */
export function SectionHeading({
  badge,
  children,
  className = 'mb-10 md:mb-16',
}: {
  badge: ReactNode
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`text-center ${className}`}>
      <Badge className="mb-4">{badge}</Badge>
      <h2 className="text-[clamp(26px,4vw,46px)] font-black leading-[1.3] tracking-[-0.5px] text-ink">
        {children}
      </h2>
    </div>
  )
}

/** 외부 폼 링크 버튼 */
export function ExternalButton({
  href,
  className,
  children,
}: {
  href: string
  className: string
  children: ReactNode
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}

/** 모바일에서만 숨기는 줄바꿈 (좁은 화면에선 자연스럽게 흐르도록) */
export const Br = () => <br className="hidden sm:block" />

export type Icon = ComponentType<SVGProps<SVGSVGElement> & { size?: number | string; strokeWidth?: number | string }>

/** 통일된 라인 아이콘 타일 */
export function IconTile({
  icon: I,
  tone = 'soft',
  size = 'md',
}: {
  icon: Icon
  tone?: 'soft' | 'brand' | 'white'
  size?: 'sm' | 'md' | 'lg'
}) {
  const box = { sm: 'size-10 rounded-xl', md: 'size-12 rounded-[14px]', lg: 'size-14 rounded-2xl' }[size]
  const px = { sm: 20, md: 24, lg: 28 }[size]
  const color = {
    soft: 'bg-brand-50 text-brand-ink ring-1 ring-brand-100',
    brand: 'bg-brand text-ink',
    white: 'bg-white text-brand-ink ring-1 ring-line',
  }[tone]
  return (
    <span className={`flex shrink-0 items-center justify-center ${box} ${color}`}>
      <I size={px} strokeWidth={1.8} aria-hidden="true" />
    </span>
  )
}
