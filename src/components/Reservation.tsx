import { Phone } from 'lucide-react'
import { Br, CONTACT, RESERVE_URL, Section } from './ui'

export default function Reservation() {
  return (
    <Section id="reservation" className="bg-brand" inner="max-w-4xl text-center">
      <span className="mb-5 inline-block rounded-full bg-black/10 px-4 py-[5px] text-[15px] font-bold text-brand-ink">지금 바로 시작하세요</span>
      <h2 className="mb-5 text-[clamp(28px,4vw,52px)] font-black leading-[1.3] tracking-[-0.5px] text-ink">병원동행이 필요하신가요?</h2>
      <p className="mb-10 text-lg leading-[1.7] text-brand-deep md:text-[22px]">
        가족을 대신해 믿고 맡길 수 있는 병원동행 서비스.
        <Br /> 지금 예약하고 나비케어를 경험해보세요.
      </p>
      <a
        href={RESERVE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-glow inline-flex w-full items-center justify-center gap-2.5 rounded-[18px] bg-ink px-8 py-5 text-xl font-extrabold text-white shadow-[0_8px_30px_rgba(0,0,0,0.2)] sm:w-auto sm:px-[60px] md:text-2xl"
      >
        <Phone size={24} strokeWidth={2} aria-hidden="true" /> 지금 예약하기
      </a>
      <p className="mt-5 text-base font-medium text-brand-ink md:text-lg">
        평일 09:00 ~ 18:00 · 상담 후 예약 진행 · 전화 상담{' '}
        <a href={`tel:${CONTACT.phone}`} className="font-bold text-ink underline underline-offset-4">
          {CONTACT.phone}
        </a>
      </p>
    </Section>
  )
}
