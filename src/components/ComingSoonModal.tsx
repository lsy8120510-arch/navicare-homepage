import { useEffect } from 'react'

/** 원본의 Astra UI 모달을 대체하는 가벼운 자체 모달 */
export default function ComingSoonModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-5" role="dialog" aria-modal="true" aria-labelledby="coming-soon-title">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative w-full max-w-[360px] overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 id="coming-soon-title" className="text-lg font-bold text-ink">
            Coming Soon
          </h2>
          <button onClick={onClose} aria-label="닫기" className="btn-glow flex size-8 items-center justify-center rounded-md text-xl text-[#666] hover:bg-soft">
            ×
          </button>
        </div>
        <div className="px-6 py-6 text-center">
          <p className="text-[17px] leading-[1.7] text-[#444]">Our mobile app is coming soon</p>
        </div>
        <div className="flex justify-center border-t border-line px-6 py-5">
          <button onClick={onClose} autoFocus className="btn-glow min-w-24 rounded-[10px] bg-brand px-6 py-2.5 text-base font-bold text-ink hover:opacity-90">
            OK
          </button>
        </div>
      </div>
    </div>
  )
}
