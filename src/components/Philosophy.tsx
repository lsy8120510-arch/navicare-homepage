import { Accessibility, ChartColumn, Heart, Landmark, Link2, Network } from 'lucide-react'
import { IconTile, Section, SectionHeading } from './ui'

const VALUES = [
  { icon: Accessibility, title: '의료 접근권 보장', desc: '이동 약자의 의료 접근권 보장을 핵심 가치로 설정합니다.' },
  { icon: Link2, title: '전 과정 밀착 지원', desc: '픽업–진료–처방–귀가의 전 과정을 밀착 지원하는 체계를 구축합니다.' },
  { icon: Landmark, title: '통합 지원 모델', desc: '단순 동행이 아닌 의료·행정 통합 지원 서비스 모델을 확립합니다.' },
  { icon: ChartColumn, title: '전문 리포트 기반', desc: '보호자 부재 상황을 전제로 한 전문 리포트 기반 신뢰 서비스를 제공합니다.' },
  { icon: Network, title: '지역 네트워크 연계', desc: '복지 사각지대 대상자 발굴을 위한 지역 네트워크 연계를 강화합니다.' },
  { icon: Heart, title: '이용자 중심 가치', desc: '모든 서비스는 이용자의 안전과 편의를 최우선으로 설계됩니다.' },
]

export default function Philosophy() {
  return (
    <Section className="bg-white">
      <SectionHeading badge="서비스 철학">
        병원 가는 길부터 귀가까지,
        <br />
        <span className="text-brand-dark">나비케어가 함께합니다</span>
      </SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {VALUES.map((v) => (
          <div key={v.title} className="rounded-[20px] border border-line bg-soft px-6 py-7 md:px-7 md:py-8">
            <div className="mb-4">
              <IconTile icon={v.icon} tone="white" />
            </div>
            <h3 className="mb-2.5 text-xl font-extrabold text-ink md:text-[21px]">{v.title}</h3>
            <p className="text-base leading-[1.7] text-[#555] md:text-[17px]">{v.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
