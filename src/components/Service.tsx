import { Accessibility, CalendarClock, Route } from 'lucide-react'
import { Br, IconTile, Section, SectionHeading } from './ui'

const PAINS = [
  {
    icon: Accessibility,
    title: '혼자 가기 어려운 병원길',
    desc: '고령이나 거동이 불편한 분들은 병원 이동 자체가 큰 부담입니다. 접수, 검사, 처방까지 혼자 처리하기 쉽지 않습니다.',
  },
  {
    icon: CalendarClock,
    title: '직접 동행하지 못하는 보호자',
    desc: '바쁜 일상 속에서 매번 가족의 병원에 함께하기 어렵습니다. 그래서 걱정이 쌓일 수밖에 없습니다.',
  },
  {
    icon: Route,
    title: '복잡한 병원 과정의 혼란',
    desc: '픽업, 접수, 진료, 검사, 처방, 귀가까지. 모르면 헤매기 쉬운 병원의 복잡한 절차들이 부담입니다.',
  },
]

const SOLUTION_TAGS = [
  '거주지 픽업 출발 (대중교통 이용)',
  '접수 · 수납 동행',
  '진료 · 검사 동행',
  '보험청구 보조',
  '안전 귀가',
  '실시간 앱 리포트',
]

export default function Service() {
  return (
    <Section id="service" className="bg-soft">
      <SectionHeading badge="이런 고민, 나비케어가 해결합니다">
        혼자 병원 가기 어렵고,
        <br />
        보호자도 항상 함께하기 힘드시죠?
      </SectionHeading>

      <div className="mb-12 grid gap-5 md:mb-16 md:grid-cols-3 md:gap-6">
        {PAINS.map((p) => (
          <div key={p.title} className="rounded-[20px] border border-line bg-white px-6 py-8 shadow-[0_2px_20px_rgba(0,0,0,0.04)] md:px-[30px] md:py-9">
            <div className="mb-5">
              <IconTile icon={p.icon} size="lg" />
            </div>
            <h3 className="mb-3 text-xl font-extrabold leading-[1.4] text-ink lg:text-[22px]">{p.title}</h3>
            <p className="text-[17px] leading-[1.8] text-[#555] lg:text-lg">{p.desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl bg-brand px-6 py-10 text-center text-ink sm:px-10 md:px-12 md:py-[60px]">
        <div className="mb-5 text-[15px] font-bold tracking-[0.5px] text-brand-ink">나비케어 솔루션</div>
        <h3 className="mb-6 text-[clamp(24px,3vw,40px)] font-black leading-[1.4] text-ink">
          단순 동행이 아닙니다.
          <br />
          <span className="text-brand-ink">의료·행정 통합 지원 서비스</span>입니다.
        </h3>
        <p className="mx-auto mb-9 max-w-[640px] text-[17px] leading-[1.8] text-brand-deep md:text-xl">
          나비케어는 픽업부터 진료 동행, 처방 확인, 귀가까지 전 과정을 함께합니다.
          <Br /> 보호자에게는 앱을 통한 실시간 리포트로 안심을 드립니다.
        </p>
        <div className="flex flex-wrap justify-center gap-2.5 md:gap-4">
          {SOLUTION_TAGS.map((t) => (
            <span key={t} className="rounded-full border border-black/10 bg-white px-4 py-2 text-[15px] font-bold text-brand-ink md:px-[22px] md:py-2.5 md:text-[17px]">
              {t}
            </span>
          ))}
        </div>
      </div>
    </Section>
  )
}
