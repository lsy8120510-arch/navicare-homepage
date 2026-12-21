import { Check, ClipboardCheck, Hospital, Search } from 'lucide-react'
import { Section, SectionHeading } from './ui'

const STEPS = [
  {
    num: '01',
    title: '대상자 발굴',
    icon: Search,
    items: ['지역 복지기관·병원·주민센터 네트워크 협력', '찾아가는 서비스 홍보 진행', '사전 상담 및 건강·이동 상태 파악'],
  },
  {
    num: '02',
    title: '전문 동행 수행',
    icon: Hospital,
    items: ['거주지 픽업 출발', '접수·수납·검사·진료 전 과정 동행', '처방 정보 기록 및 약무 보조', '안전 귀가 지원'],
  },
  {
    num: '03',
    title: '사후 관리',
    icon: ClipboardCheck,
    items: ['보호자용 디지털 리포트 즉시 송부', '간헐적 돌봄 및 디지털 케어 서비스 연계', '필요 시 재방문 예약 지원'],
  },
]

export default function Process() {
  return (
    <Section id="process" className="bg-white">
      <SectionHeading badge="이용 절차">
        처음부터 끝까지,
        <br />
        나비케어가 함께합니다
      </SectionHeading>

      <div className="mb-10 grid gap-6 md:mb-14 lg:grid-cols-3 lg:gap-8">
        {STEPS.map((s, i) => {
          const featured = i === 1
          return (
            <div key={s.num} className="relative">
              {i < STEPS.length - 1 && (
                <div className="absolute -right-4 top-[52px] z-[1] hidden h-[3px] w-8 bg-brand lg:block" />
              )}
              <div
                className={`h-full rounded-3xl border-2 bg-white px-6 py-8 md:px-8 md:py-10 ${
                  featured ? 'border-brand shadow-[0_8px_40px_rgba(255,192,17,0.15)]' : 'border-line shadow-[0_2px_20px_rgba(0,0,0,0.04)]'
                }`}
              >
                <div className="mb-6 flex items-center gap-4 md:mb-8">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand text-xl font-black text-ink">{s.num}</div>
                  <div>
                    <s.icon size={24} strokeWidth={1.8} className="mb-1 text-brand-dark" aria-hidden="true" />
                    <div className="text-xl font-extrabold text-ink md:text-[22px]">{s.title}</div>
                  </div>
                </div>
                <ul className="flex flex-col gap-3 md:gap-4">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check size={20} strokeWidth={2.4} className="mt-[3px] shrink-0 text-brand-dark" aria-hidden="true" />
                      <span className="text-[17px] leading-[1.6] text-[#444] md:text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )
        })}
      </div>

      <div className="rounded-[18px] bg-brand px-6 py-6 text-center md:px-10 md:py-7">
        <p className="text-lg font-extrabold text-ink md:text-xl">오프라인 현장 중심의 의료 접근 통합 서비스 체계를 구축합니다.</p>
      </div>
    </Section>
  )
}
