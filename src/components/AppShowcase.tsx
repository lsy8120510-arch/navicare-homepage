import { useRef, useState } from 'react'
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  FileHeart,
  KeyRound,
  MessageCircle,
  QrCode,
  Radio,
  Siren,
  UserRound,
  Users,
} from 'lucide-react'
import { Badge, IconTile, Section } from './ui'

import u01 from '../assets/screens/u01.webp'
import u02 from '../assets/screens/u02.webp'
import u03 from '../assets/screens/u03.webp'
import u04 from '../assets/screens/u04.webp'
import u05 from '../assets/screens/u05.webp'
import g01 from '../assets/screens/g01.webp'
import g02 from '../assets/screens/g02.webp'
import g03 from '../assets/screens/g03.webp'
import g04 from '../assets/screens/g04.webp'
import g05 from '../assets/screens/g05.webp'
import m01 from '../assets/screens/m01.webp'
import m02 from '../assets/screens/m02.webp'
import m03 from '../assets/screens/m03.webp'
import m04 from '../assets/screens/m04.webp'
import m05 from '../assets/screens/m05.webp'

/** 핵심 기능 6가지 (나비케어 앱 개발 활동 보고서 기준) */
const FEATURES = [
  { icon: Radio, title: '동행 5단계 실시간 공유', desc: '픽업부터 귀가까지 매니저가 단계를 넘길 때마다 보호자 앱의 진행 표시·지도·타임라인이 함께 갱신됩니다.' },
  { icon: FileHeart, title: '진료 결과 케어 리포트', desc: '방문 요약, 의사 소견, 처방 변경과 주의 사항, 처방전·영수증 사진을 리포트 한 장으로 받아봅니다.' },
  { icon: QrCode, title: '처방전 QR 등록 · 투약 알림', desc: '처방전을 QR로 등록하면 아침·저녁 등 시간대별 투약 알림이 울립니다.' },
  { icon: Siren, title: '긴급 SOS · 긴급 보호자', desc: '어르신은 버튼 하나로 긴급 SOS를, 보호자는 동행 중 매니저와 바로 긴급 통화를 할 수 있습니다.' },
  { icon: MessageCircle, title: '보호자–매니저 채팅', desc: '궁금한 점을 채팅으로 남기면 매니저가 어르신 동행에 지장이 없는 때에 확인하고 답변드립니다. 급한 일은 긴급 통화로 연락하세요.' },
  { icon: KeyRound, title: '동의 기반 보호자 연결', desc: '어르신이 발급한 6자리 코드로, 본인이 동의할 때만 가족과 연결됩니다. 투약 정보는 횟수만 표시합니다.' },
]

const FLOW = [
  { step: '픽업', desc: '자택 방문 · 출발' },
  { step: '접수', desc: '병원 도착 · 접수' },
  { step: '진료', desc: '진료실 동석' },
  { step: '처방', desc: '처방 · 약 수령' },
  { step: '귀가', desc: '안전 귀가 · 리포트' },
]

const ROLES = [
  {
    key: 'user',
    label: '이용자 앱',
    icon: UserRound,
    title: '어르신이 직접 쓰는 앱',
    desc: '예약부터 복약까지, 오늘 해야 할 일을 큰 글씨로 한 화면씩 보여줍니다.',
    accent: 'bg-brand',
    screens: [
      { src: u01, name: '홈', desc: '다음 병원 방문 D-DAY, 담당 매니저 원터치 통화, 방문 기록' },
      { src: u02, name: '서비스 예약', desc: '픽업 장소·병원·일시·진료과 입력, 자동 매칭 또는 직접 선택' },
      { src: u03, name: '처방 · 복약 관리', desc: '처방전 QR 스캔, 투약 알림, 긴급 보호자 설정과 긴급 SOS' },
      { src: u04, name: '예약 현황', desc: '매칭 완료·대기·완료 상태와 예약번호, 매칭 제안 알림' },
      { src: u05, name: '마이페이지 · 보호자 연결', desc: '보호자 연결 코드 발급(1회용·10분), 기본·건강 정보, 담당 매니저' },
    ],
  },
  {
    key: 'guardian',
    label: '보호자 앱',
    icon: Users,
    title: '멀리 있는 가족을 위한 앱',
    desc: '함께 가지 못해도, 지금 어디서 무엇을 하고 있는지 알 수 있습니다.',
    accent: 'bg-[#7c3aed]',
    screens: [
      { src: g01, name: '실시간 동행 모니터링', desc: 'LIVE 단계 표시, 위치 지도, 예상 소요 시간과 실시간 업데이트' },
      { src: g02, name: '케어 리포트', desc: '방문 요약·의사 소견, 처방 변경·주의 사항, 첨부 문서' },
      { src: g03, name: '매니저 채팅', desc: '매니저에게 메시지 남기기(동행 틈틈이 확인 후 답변), 상단 긴급 통화 버튼' },
      { src: g04, name: '보호자 마이페이지', desc: '부모님 등 여러 이용자 관리, 이용 내역·비용·투약 알림 내역' },
      { src: g05, name: '이용자 연결', desc: '6자리 연결 코드·전화번호 연결, 이용자가 동의할 때만 연결' },
    ],
  },
  {
    key: 'manager',
    label: '매니저 앱',
    icon: BadgeCheck,
    title: '현장 동행 매니저를 위한 업무 앱',
    desc: '매칭 신청부터 동행 진행, 보고서와 정산까지 한 앱에서 처리합니다.',
    accent: 'bg-[#0f9d8a]',
    screens: [
      { src: m01, name: '매칭 센터', desc: '미배정 예약 확인과 신청, 휠체어·보청기 등 케어 조건 표시' },
      { src: m02, name: '동행 진행', desc: '5단계 진행·경과 시간, 위치 지도, 보호자 긴급 연락' },
      { src: m03, name: '이용자 상세', desc: '기본 정보·진단명, 케어 메모, 투약 알람 설정' },
      { src: m04, name: '동행 보고서 작성', desc: '처방전·영수증 첨부, 방문 요약, 다음 예약 → 케어 리포트 전송' },
      { src: m05, name: '매니저 마이페이지', desc: '이달·누적 동행 실적, 자격·경력·리뷰, 알림과 정산 계좌' },
    ],
  },
]

export default function AppShowcase() {
  const [active, setActive] = useState(0)
  const role = ROLES[active]
  const rail = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: 1 | -1) => {
    const el = rail.current
    if (!el) return
    const card = el.querySelector('figure')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 240) + 20), behavior: 'smooth' })
  }

  const selectRole = (i: number) => {
    setActive(i)
    rail.current?.scrollTo({ left: 0 })
  }

  return (
    <Section id="app" className="bg-white">
      {/* 소개 */}
      <div className="mb-12 grid items-end gap-6 md:mb-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <div className="text-center lg:text-left">
          <Badge className="mb-4">나비케어 앱 · 출시 준비 중</Badge>
          <h2 className="text-[clamp(26px,4vw,46px)] font-black leading-[1.3] tracking-[-0.5px] text-ink">
            한 번의 병원 방문,
            <br />
            <span className="text-brand-dark">세 사람이 각자의 앱으로</span>
            <br />
            함께 봅니다
          </h2>
        </div>
        <p className="text-center text-[17px] leading-[1.8] text-[#555] md:text-xl lg:text-left">
          어르신은 예약과 복약을, 가족은 실시간 동행 현황과 진료 결과를, 매니저는 동행 진행과 보고서를 각자의 앱에서 확인합니다. 지금은
          베타 테스트 중이며, 정식 출시되면 앱 마켓에서 내려받을 수 있습니다.
        </p>
      </div>

      {/* 동행 5단계 */}
      <ol className="mb-12 grid grid-cols-5 gap-1.5 sm:gap-3 md:mb-16">
        {FLOW.map((f, i) => (
          <li key={f.step} className="relative rounded-2xl bg-brand-50 px-1 py-4 text-center ring-1 ring-brand-100 sm:px-3 sm:py-5">
            <span className="mx-auto mb-2 flex size-8 items-center justify-center rounded-full bg-brand text-sm font-extrabold text-ink sm:size-9 sm:text-base">
              {i + 1}
            </span>
            <span className="block text-base font-extrabold text-ink sm:text-lg">{f.step}</span>
            <span className="mt-1 hidden text-sm leading-snug text-brand-ink sm:block md:text-[15px]">{f.desc}</span>
          </li>
        ))}
      </ol>

      {/* 핵심 기능 */}
      <div className="mb-14 grid gap-4 sm:grid-cols-2 md:mb-20 md:gap-5 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <div key={f.title} className="flex gap-4 rounded-[20px] border border-line bg-soft p-6 md:p-7">
            <IconTile icon={f.icon} tone="brand" />
            <div>
              <h3 className="mb-1.5 text-lg font-extrabold leading-snug text-ink md:text-xl">{f.title}</h3>
              <p className="text-base leading-[1.7] text-[#555] md:text-[17px]">{f.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 역할별 화면 */}
      <div className="rounded-[28px] bg-soft px-4 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div className="mb-8 flex flex-col items-center gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="text-center lg:text-left">
            <h3 className="mb-2 text-2xl font-black text-ink md:text-[30px]">{role.title}</h3>
            <p className="text-base text-[#555] md:text-lg">{role.desc}</p>
          </div>
          <div role="tablist" aria-label="앱 종류" className="grid w-full max-w-md grid-cols-3 gap-2 lg:w-auto">
            {ROLES.map((r, i) => {
              const on = i === active
              return (
                <button
                  key={r.key}
                  role="tab"
                  aria-selected={on}
                  onClick={() => selectRole(i)}
                  className={`btn-glow flex items-center justify-center gap-1.5 rounded-xl border-2 px-2 py-3 text-[15px] transition-colors sm:text-base ${
                    on ? 'border-ink bg-ink font-bold text-white' : 'border-[#ddd] bg-white font-semibold text-[#555]'
                  }`}
                >
                  <r.icon size={18} strokeWidth={2} aria-hidden="true" className="hidden sm:block" />
                  <span className="whitespace-nowrap">{r.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="relative">
          <div
            ref={rail}
            className="-mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {role.screens.map((s) => (
              <figure key={s.name} className="w-[62vw] max-w-[230px] shrink-0 snap-start sm:w-[220px] lg:w-auto lg:max-w-none">
                <div className="rounded-[30px] bg-ink p-[7px] shadow-[0_18px_40px_rgba(0,0,0,0.18)]">
                  <img
                    src={s.src}
                    alt={`${role.label} ${s.name} 화면`}
                    loading="lazy"
                    width={390}
                    height={844}
                    className="aspect-[390/844] w-full rounded-[24px] object-cover"
                  />
                </div>
                <figcaption className="mt-4 px-1">
                  <span className={`mb-2 inline-block h-1 w-6 rounded-full ${role.accent}`} />
                  <span className="block text-[17px] font-extrabold text-ink">{s.name}</span>
                  <span className="mt-1 block text-[15px] leading-[1.6] text-[#666]">{s.desc}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-4 flex justify-center gap-3 lg:hidden">
            <button onClick={() => scrollBy(-1)} aria-label="이전 화면" className="btn-glow flex size-11 items-center justify-center rounded-full bg-white text-ink ring-1 ring-line">
              <ChevronLeft size={22} />
            </button>
            <button onClick={() => scrollBy(1)} aria-label="다음 화면" className="btn-glow flex size-11 items-center justify-center rounded-full bg-white text-ink ring-1 ring-line">
              <ChevronRight size={22} />
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-[#888]">베타 테스트 화면입니다. 화면 속 이름·병원·일정은 시연용 가상 데이터입니다.</p>
      </div>
    </Section>
  )
}
