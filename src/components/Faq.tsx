import { useState } from 'react'
import { Plus } from 'lucide-react'
import { CONTACT, Section, SectionHeading } from './ui'

const FAQS = [
  {
    q: '병원동행 서비스는 어떤 과정을 지원하나요?',
    a: '거주지 픽업부터 병원 접수, 수납, 검사, 진료 동행, 처방 확인, 안전 귀가까지 전 과정을 지원합니다. 단순 이동 지원이 아닌 모든 병원 절차를 함께합니다.',
  },
  {
    q: '보호자는 어떤 내용을 확인할 수 있나요?',
    a: '나비케어 앱을 통해 실시간으로 동행 상황, 진료 진행 현황, 처방 내용, 귀가 완료 여부 등을 확인하실 수 있습니다. 모든 정보는 단계별로 자동 알림 발송됩니다.',
  },
  {
    q: '앱에서는 무엇을 볼 수 있나요?',
    a: '실시간 동행 현황, 단계별 리포트, 진료 결과 요약, 처방 정보, 매니저와의 소통 채널, 다음 예약 연계 등 병원동행과 관련된 모든 정보를 앱 하나에서 확인하실 수 있습니다.',
  },
  {
    q: '예약은 어떻게 하나요?',
    a: `전화(${CONTACT.phone}) 또는 온라인 예약 신청서로 예약하실 수 있습니다. 예약 시 이용자 정보, 방문 병원, 날짜와 시간을 알려주시면 담당 매니저를 배정해드립니다. 평일 09:00~18:00 운영합니다.`,
  },
  {
    q: '매니저는 어떻게 지원하나요?',
    a: '나비케어 홈페이지의 매니저 지원하기 또는 이메일을 통해 지원하실 수 있습니다. 간호조무사, 요양보호사, 사회복지사, 병원동행매니저 자격증 소지자를 우대합니다. 교육 및 시스템 사용법 안내 후 활동을 시작합니다.',
  },
  {
    q: '서비스 지역은 어디인가요?',
    a: '현재 경기도 파주 지역에서 서비스를 운영하고 있습니다. 서비스 지역은 지속적으로 확대 중이며, 자세한 내용은 예약 상담 시 확인해 드립니다.',
  },
]

export default function Faq() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <Section className="bg-white" inner="max-w-3xl">
      <SectionHeading badge="자주 묻는 질문" className="mb-10 md:mb-14">
        궁금한 점이 있으신가요?
      </SectionHeading>
      <div className="flex flex-col gap-3 md:gap-4">
        {FAQS.map((f, i) => {
          const on = open === i
          return (
            <div
              key={f.q}
              className={`overflow-hidden rounded-[18px] border-2 transition-all ${on ? 'border-brand bg-brand-50' : 'border-line bg-[#f9f9f9]'}`}
            >
              <button
                onClick={() => setOpen(on ? null : i)}
                aria-expanded={on}
                className="btn-glow flex w-full items-center justify-between gap-4 rounded-2xl border-none bg-transparent px-5 py-5 text-left md:px-8 md:py-[26px]"
              >
                <span className="text-lg font-bold leading-[1.4] text-ink md:text-xl">{f.q}</span>
                <Plus size={26} strokeWidth={2.2} aria-hidden="true" className={`shrink-0 text-brand-dark transition-transform ${on ? 'rotate-45' : ''}`} />
              </button>
              {on && (
                <div className="px-5 pb-5 md:px-8 md:pb-[26px]">
                  <p className="text-[17px] leading-[1.8] text-[#444] md:text-[19px]">{f.a}</p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </Section>
  )
}
