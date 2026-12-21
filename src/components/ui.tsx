import type { ReactNode } from 'react'

export const RESERVE_URL = 'https://form.naver.com/response/OsvT6O5P33'
export const MANAGER_URL = 'https://form.naver.com/response/05H3bGb22y4WhuHhLdKwJw'

export const NAV_ITEMS = [
  { label: '서비스 소개', href: '#service' },
  { label: '이용 대상', href: '#audience' },
  { label: '이용 절차', href: '#process' },
  { label: '앱 리포트', href: '#app' },
  { label: '매니저 모집', href: '#manager' },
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
