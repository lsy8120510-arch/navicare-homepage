import { useState } from 'react'
import {
  BadgeCheck, Bell, CalendarCheck, Car, ClipboardList, FileText, HeartHandshake, LayoutGrid, Pill, Smartphone, Smile, Sprout, UserRound, Users,
} from 'lucide-react'
import { IconTile, MANAGER_URL, RESERVE_URL, Section, SectionHeading } from './ui'

const TABS = [
  {
    label: '보호자',
    icon: Users,
    title: '직접 동행하지 못해도 안심하세요',
    desc: '멀리 계셔도, 바쁘셔도 괜찮습니다. 나비케어 앱으로 가족의 병원 과정을 실시간으로 확인하실 수 있습니다.',
    points: [
      { icon: Smartphone, text: '앱으로 실시간 진행 상황 확인' },
      { icon: FileText, text: '진료 내용·처방 정보 리포트 수신' },
      { icon: Bell, text: '단계별 알림으로 투명한 정보 확인' },
      { icon: CalendarCheck, text: '필요 시 다음 예약 연계까지' },
    ],
    color: '#EFF6FF',
  },
  {
    label: '이용자',
    icon: UserRound,
    title: '혼자가 아닌, 함께하는 병원길',
    desc: '이동부터 귀가까지 매니저가 옆에서 도와드립니다. 복잡한 병원 절차를 편안하고 안정적으로 이용할 수 있습니다.',
    points: [
      { icon: Car, text: '거주지 픽업부터 귀가까지 안전 지원' },
      { icon: ClipboardList, text: '접수·수납·검사·진료 전 과정 동행' },
      { icon: Pill, text: '처방 정보 확인 및 복약 안내' },
      { icon: Smile, text: '편안하고 덜 복잡한 병원 경험' },
    ],
    color: '#FFF8E1',
  },
  {
    label: '매니저',
    icon: BadgeCheck,
    title: '의미 있는 돌봄 일자리',
    desc: '지역사회에 기여하는 전문 돌봄 매니저로 활동하세요. 체계적인 운영 시스템과 함께 성장할 수 있습니다.',
    points: [
      { icon: HeartHandshake, text: '의미 있는 의료동행 돌봄 역할' },
      { icon: LayoutGrid, text: '체계적인 운영 시스템 기반 활동' },
      { icon: Smartphone, text: '앱 기반 리포트로 전문적 업무 수행' },
      { icon: Sprout, text: '지역사회에 기여하는 보람 있는 일' },
    ],
    color: '#F0FDF4',
  },
]

export default function Audience() {
  const [active, setActive] = useState(0)
  const tab = TABS[active]
  const isManager = active === 2

  return (
    <Section id="audience" className="bg-soft">
      <SectionHeading badge="이용 대상" className="mb-10 md:mb-14">
        나비케어는 모두를 위한 서비스입니다
      </SectionHeading>

      <div role="tablist" className="mx-auto mb-8 grid max-w-xl grid-cols-3 gap-2 sm:flex sm:max-w-none sm:flex-wrap sm:justify-center sm:gap-3 md:mb-10">
        {TABS.map((t, i) => {
          const on = active === i
          return (
            <button
              key={t.label}
              role="tab"
              aria-selected={on}
              onClick={() => setActive(i)}
              className={`btn-glow rounded-[14px] border-2 px-2 py-3 text-base transition-all sm:px-9 sm:py-3.5 sm:text-xl ${
                on ? 'border-brand bg-brand font-extrabold text-ink' : 'border-[#ddd] bg-white font-semibold text-[#555]'
              }`}
            >
              <span className="flex flex-col items-center justify-center gap-1 sm:flex-row sm:gap-2">
                <t.icon size={22} strokeWidth={1.9} aria-hidden="true" />
                {t.label}
              </span>
            </button>
          )
        })}
      </div>

      <div className="rounded-[28px] border border-line bg-white px-5 py-8 shadow-[0_4px_40px_rgba(0,0,0,0.06)] sm:px-10 sm:py-12 lg:px-12 lg:py-[60px]">
        <div className="grid items-center gap-8 md:grid-cols-2 lg:gap-12">
          <div>
            <div className="mb-7 rounded-[18px] px-6 py-6 sm:px-8 sm:py-7" style={{ backgroundColor: tab.color }}>
              <span className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-white/80 text-ink">
                <tab.icon size={30} strokeWidth={1.7} aria-hidden="true" />
              </span>
              <h3 className="mb-3 text-[26px] font-black leading-[1.3] text-ink lg:text-[30px]">{tab.title}</h3>
              <p className="text-[17px] leading-[1.7] text-[#555] lg:text-[19px]">{tab.desc}</p>
            </div>
            <a
              href={isManager ? MANAGER_URL : RESERVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow block rounded-[14px] bg-brand px-9 py-4 text-center text-lg font-extrabold text-ink sm:inline-block md:text-xl"
            >
              {isManager ? '매니저 지원하기 →' : '지금 예약하기 →'}
            </a>
          </div>

          <div className="flex flex-col gap-3 md:gap-4">
            {tab.points.map((p) => (
              <div key={p.text} className="flex items-center gap-4 rounded-2xl border border-line bg-soft px-5 py-5 sm:gap-[18px] sm:px-7 sm:py-6">
                <IconTile icon={p.icon} tone="white" />
                <span className="text-[17px] font-semibold leading-[1.5] text-ink lg:text-[19px]">{p.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}
