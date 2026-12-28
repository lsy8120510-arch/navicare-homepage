import { Car, Check, Clock, Droplet, Hospital, Info, Repeat, Timer } from 'lucide-react'
import { IconTile, RESERVE_URL, Section, SectionHeading } from './ui'

/** 이용요금표(부가세 포함 소비자 안내 가격) */
const GENERAL = [
  { time: '2시간', price: '50,000' },
  { time: '3시간', price: '70,000' },
  { time: '4시간', price: '85,000' },
  { time: '5시간', price: '100,000' },
]

const DIALYSIS = [
  { label: '혈액투석 동행', time: '5시간', price: '90,000' },
  { label: '혈액투석 편도', time: '편도 1회', price: '30,000' },
]

const EXTRA = [
  { time: '15분', price: '5,000' },
  { time: '30분', price: '10,000' },
  { time: '45분', price: '15,000' },
  { time: '60분', price: '20,000' },
]

const REGULAR = [
  { label: '주 3회', calc: '90,000원 × 3회', price: '270,000' },
  { label: '월 12회', calc: '90,000원 × 12회', discount: '5% 할인 (-54,000원)', before: '1,080,000', price: '1,026,000' },
]

const INCLUDED = [
  '병원 접수 및 수납 지원',
  '검사 및 진료 과정 동행',
  '약국 동행 및 처방 내용 확인',
  '진료 결과보고서 작성 및 보호자 전달',
  '이용자 상태 및 생활관리 주의사항 전달',
]

const SEPARATE = [
  { item: '교통비', rule: '이용 상황 및 이동수단에 따라 별도 안내' },
  { item: '주차비 · 통행료', rule: '실제 발생 시 별도 안내' },
]

const card = 'rounded-3xl border border-line bg-white p-6 shadow-[0_2px_20px_rgba(0,0,0,0.04)] sm:p-8'
const won = 'text-[15px] font-semibold text-[#888]'

export default function Pricing() {
  return (
    <Section id="pricing" className="bg-white">
      <SectionHeading badge="이용 요금">
        투명한 요금으로
        <br />
        안심하고 이용하세요
      </SectionHeading>

      {/* 1·3. 일반 병원동행 · 추가 요금 */}
      <div className="mb-5 grid gap-5 md:mb-6 lg:grid-cols-[1.4fr_1fr] lg:gap-6">
        <div className={`${card} border-2 border-brand`}>
          <div className="mb-6 flex items-center gap-3">
            <IconTile icon={Hospital} tone="brand" />
            <div>
              <h3 className="text-xl font-extrabold text-ink md:text-2xl">일반 병원동행</h3>
              <p className="text-[15px] text-[#666]">픽업부터 귀가까지 전 과정 동행</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {GENERAL.map((g) => (
              <div key={g.time} className="rounded-2xl bg-brand-50 px-3 py-5 text-center ring-1 ring-brand-100">
                <div className="mb-2 text-base font-bold text-brand-ink">{g.time}</div>
                <div className="whitespace-nowrap text-[clamp(22px,2.3vw,28px)] font-black leading-none tracking-[-0.5px] text-ink tabular-nums">{g.price}</div>
                <div className={`mt-1 ${won}`}>원</div>
              </div>
            ))}
          </div>
        </div>

        <div className={card}>
          <div className="mb-5 flex items-center gap-3">
            <IconTile icon={Timer} />
            <h3 className="text-xl font-extrabold text-ink md:text-[22px]">추가 이용요금</h3>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-2">
            {EXTRA.map((e) => (
              <div key={e.time} className="rounded-2xl border border-line px-1 py-4 text-center">
                <div className="mb-1 flex items-center justify-center gap-1 text-[15px] font-semibold text-[#555]">
                  <Clock size={14} strokeWidth={2} aria-hidden="true" className="hidden sm:block" />+{e.time}
                </div>
                <div className="whitespace-nowrap text-xl font-extrabold text-ink tabular-nums">{e.price}원</div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-[15px] leading-relaxed text-[#666]">※ 기본 이용시간 초과 시 15분 단위로 추가 요금을 적용합니다.</p>
        </div>

      </div>

      {/* 2·4. 혈액투석 동행 · 정기 혈액투석 */}
      <div className="mb-5 grid gap-5 md:mb-6 lg:grid-cols-2 lg:gap-6">
        <div className={card}>
          <div className="mb-6 flex items-center gap-3">
            <IconTile icon={Droplet} tone="brand" />
            <div>
              <h3 className="text-xl font-extrabold text-ink md:text-2xl">혈액투석 동행</h3>
              <p className="text-[15px] text-[#666]">1회 이용요금</p>
            </div>
          </div>
          <ul className="flex flex-col gap-3">
            {DIALYSIS.map((d) => (
              <li key={d.label} className="flex items-center justify-between gap-3 rounded-2xl bg-brand-50 px-5 py-4 ring-1 ring-brand-100">
                <div>
                  <div className="text-[17px] font-bold text-ink">{d.label}</div>
                  <div className="text-[15px] text-[#666]">{d.time}</div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-ink tabular-nums">{d.price}</span>
                  <span className={`ml-0.5 ${won}`}>원</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className={card}>
          <div className="mb-5 flex items-center gap-3">
            <IconTile icon={Repeat} />
            <h3 className="text-xl font-extrabold text-ink md:text-[22px]">정기 혈액투석 이용금액</h3>
          </div>
          <ul className="flex flex-col gap-3">
            {REGULAR.map((r) => (
              <li key={r.label} className="flex items-center justify-between gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
                <div>
                  <div className="text-[17px] font-bold text-ink">{r.label}</div>
                  <div className="text-[15px] text-[#666]">{r.calc}</div>
                  {r.discount && (
                    <span className="mt-1.5 inline-block rounded-full bg-[#fee2e2] px-2.5 py-0.5 text-[13px] font-bold text-[#dc2626]">{r.discount}</span>
                  )}
                </div>
                <div className="text-right">
                  {r.before && <div className="text-[15px] text-[#999] line-through tabular-nums">{r.before}원</div>}
                  <span className="text-2xl font-black text-ink tabular-nums">{r.price}</span>
                  <span className={`ml-0.5 ${won}`}>원</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[15px] leading-relaxed text-[#666]">※ 혈액투석 동행(5시간) 12회 이용 시마다 해당 12회 요금에 5% 할인을 적용합니다.</p>
        </div>
      </div>

      {/* 6·7. 기본 제공 서비스 · 별도 비용 */}
      <div className="mb-8 grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:gap-6">
        <div className="rounded-3xl bg-brand p-6 sm:p-8">
          <span className="mb-4 inline-block rounded-full bg-white px-4 py-[5px] text-sm font-bold text-brand-ink md:text-[15px]">요금에 모두 포함</span>
          <h3 className="mb-5 text-xl font-extrabold text-ink md:text-[22px]">기본 제공 서비스</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {INCLUDED.map((i) => (
              <li key={i} className="flex items-start gap-2.5 text-[17px] font-semibold leading-snug text-ink">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white">
                  <Check size={15} strokeWidth={2.8} className="text-brand-ink" aria-hidden="true" />
                </span>
                {i}
              </li>
            ))}
          </ul>
        </div>

        <div className={card}>
          <div className="mb-5 flex items-center gap-3">
            <IconTile icon={Car} />
            <h3 className="text-xl font-extrabold text-ink md:text-[22px]">교통비 및 별도 비용</h3>
          </div>
          <dl className="flex flex-col gap-3">
            {SEPARATE.map((s) => (
              <div key={s.item} className="rounded-2xl bg-soft px-5 py-4">
                <dt className="text-[17px] font-bold text-ink">{s.item}</dt>
                <dd className="text-[15px] text-[#555]">{s.rule}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* 안내사항 */}
      <div className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
        <ul className="flex flex-col gap-2 text-[15px] leading-relaxed text-[#555] md:text-base">
          <li className="flex gap-2">
            <Info size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-brand-dark" aria-hidden="true" />
            모든 요금은 부가세 포함 소비자 안내 가격입니다.
          </li>
          <li className="flex gap-2">
            <Info size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-brand-dark" aria-hidden="true" />
            오전 8시 이전 예약은 이용금액의 20%가 할증됩니다.
          </li>
          <li className="flex gap-2">
            <Info size={18} strokeWidth={2} className="mt-0.5 shrink-0 text-brand-dark" aria-hidden="true" />
            이용시간, 진료 일정, 검사 종류 및 이동 상황에 따라 사전 협의가 필요할 수 있습니다.
          </li>
        </ul>
        <a
          href={RESERVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-glow shrink-0 rounded-[14px] bg-brand px-8 py-4 text-center text-lg font-extrabold text-ink"
        >
          예약 상담하기 →
        </a>
      </div>
    </Section>
  )
}
