import { ClipboardList, FileChartColumn, MessagesSquare, ShieldCheck, Stethoscope, UserCheck } from 'lucide-react'
import { IconTile, Section, SectionHeading } from './ui'

const ITEMS = [
  { icon: FileChartColumn, title: '전 과정 기록 운영', desc: '모든 동행 과정을 기록하여 투명하게 관리합니다. 리포트는 즉시 보호자에게 전달됩니다.' },
  { icon: UserCheck, title: '책임 있는 전담 매니저', desc: '배정된 매니저 중심으로 책임 있는 서비스가 이루어집니다.' },
  { icon: ShieldCheck, title: '이용자 중심 안전 동행', desc: '이용자의 안전과 편의를 최우선으로 모든 서비스를 설계합니다.' },
  { icon: MessagesSquare, title: '신뢰 기반 소통', desc: '보호자, 이용자, 매니저 간 투명한 커뮤니케이션 체계를 유지합니다.' },
  { icon: ClipboardList, title: '보호자 리포트 체계', desc: '보호자가 없는 상황에서도 안심할 수 있는 전문 리포트 시스템을 운영합니다.' },
  { icon: Stethoscope, title: '의료 전문성 기반', desc: '의료·행정 지식을 갖춘 매니저가 전문적인 병원동행 서비스를 제공합니다.' },
]

export default function Trust() {
  return (
    <Section className="bg-soft">
      <SectionHeading badge="신뢰와 안전" className="mb-10 md:mb-14">
        나비케어는 신뢰를 최우선으로 합니다
      </SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
        {ITEMS.map((t) => (
          <div key={t.title} className="rounded-[20px] border border-line bg-white px-6 py-8 shadow-[0_2px_16px_rgba(0,0,0,0.04)] md:px-[30px] md:py-9">
            <div className="mb-[18px]">
              <IconTile icon={t.icon} size="lg" />
            </div>
            <h3 className="mb-2.5 text-xl font-extrabold text-ink md:text-[22px]">{t.title}</h3>
            <p className="text-base leading-[1.7] text-[#555] md:text-[17px]">{t.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
