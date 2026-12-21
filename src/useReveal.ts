import { useEffect } from 'react'

/**
 * 스크롤 등장 효과: 섹션 안의 콘텐츠 블록과 카드들이 화면에 들어올 때
 * 아래에서 하나씩 올라오도록 .reveal / .is-visible 클래스를 붙입니다.
 * 동작 줄이기(prefers-reduced-motion) 설정이 켜져 있으면 적용하지 않습니다.
 */
const TARGETS = [
  'main section > div > *', // 섹션 제목·본문 블록
  'main section .grid > *', // 카드 그리드
  'main section ol > li', // 단계 목록
  'main section [role="tablist"] + div > *',
  'footer > div > div > *',
].join(',')

export default function useReveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    const els = Array.from(document.querySelectorAll<HTMLElement>(TARGETS)).filter((el) => !el.matches('a, button'))
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.add('is-visible')
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )

    for (const el of els) {
      // 같은 줄의 형제 카드끼리 순서대로 시차를 둡니다
      const idx = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0
      el.style.setProperty('--reveal-delay', `${Math.min(idx, 5) * 90}ms`)
      el.classList.add('reveal')
      io.observe(el)
    }
    return () => io.disconnect()
  }, [])
}
