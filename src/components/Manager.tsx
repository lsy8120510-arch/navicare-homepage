import { ClipboardList, HeartHandshake, Smartphone, Sprout } from 'lucide-react'
import { Badge, IconTile, MANAGER_URL, Section } from './ui'

const PERKS = [
  { icon: HeartHandshake, title: '의미 있는 돌봄 일자리', desc: '어르신의 병원길을 함께하며 실질적인 도움을 드리는 보람 있는 역할입니다.' },
  { icon: ClipboardList, title: '체계적인 운영 시스템', desc: '나비케어의 체계적인 매니저 관리 시스템 안에서 안전하게 활동합니다.' },
  { icon: Smartphone, title: '앱 기반 전문 업무', desc: '앱으로 배정·리포트·소통을 처리하며 전문적으로 서비스를 수행합니다.' },
  { icon: Sprout, title: '지역사회 기여', desc: '내 지역에서 이웃을 돕는 의미 있고 보람 있는 사회적 역할입니다.' },
]

export default function Manager() {
  return (
    <Section id="manager" className="bg-soft">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <div className="text-center lg:text-left">
          <Badge className="mb-5">
            <span className="mr-1.5 inline-block size-2 -translate-y-px rounded-full bg-brand-dark align-middle" />상시 모집 중
          </Badge>
          <h2 className="mb-5 text-[clamp(26px,4vw,46px)] font-black leading-[1.3] tracking-[-0.5px] text-ink">
            나비케어 매니저
            <br />
            지금 함께하세요
          </h2>
          <p className="mx-auto mb-9 max-w-xl text-[17px] leading-[1.8] text-[#555] md:text-xl lg:mx-0">
            간호조무사, 요양보호사, 사회복지사, 병원동행매니저 자격증 소지자를 우대합니다. 파주·경기도 지역에서 병원동행 매니저로 취업해, 지역사회에 기여하면서 의미 있게 성장할 수 있는 일자리입니다.
          </p>
          <a
            href={MANAGER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow block rounded-2xl bg-brand px-11 py-[18px] text-xl font-extrabold text-ink shadow-[0_4px_24px_rgba(255,192,17,0.35)] sm:inline-block md:text-[22px]"
          >
            매니저 지원하기 →
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-1">
          {PERKS.map((p) => (
            <div key={p.title} className="flex items-start gap-4 rounded-[18px] border border-line bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] md:gap-[18px] md:p-7">
              <IconTile icon={p.icon} />
              <div>
                <div className="mb-1.5 text-xl font-extrabold text-ink md:text-[21px]">{p.title}</div>
                <div className="text-base leading-[1.6] text-[#555] md:text-[17px]">{p.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
