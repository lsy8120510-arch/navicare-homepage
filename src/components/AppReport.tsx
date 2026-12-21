import { Section } from './ui'

const FEATURES = [
  { icon: '💬', title: '실시간 소통', desc: '보호자와 매니저 간 즉각적인 메시지 연결' },
  { icon: '📊', title: '진행 상황 리포트', desc: '접수·진료·처방 단계별 상세 리포트 확인' },
  { icon: '💊', title: '처방 정보 공유', desc: '진료 결과와 처방 내용을 즉시 앱으로 전달' },
  { icon: '📅', title: '예약 연동', desc: '다음 예약까지 앱에서 손쉽게 연계 관리' },
]

const FEED = [
  { type: '알림', text: '매니저가 픽업 출발했습니다', time: '10:02', color: '#22c55e' },
  { type: '리포트', text: '서울아산병원 접수 완료', time: '10:22', color: '#ECAE00' },
  { type: '진행', text: '내과 진료 대기 중입니다', time: '10:30', color: '#3b82f6' },
]

export default function AppReport({ onAppDownload }: { onAppDownload: () => void }) {
  return (
    <Section id="app" className="bg-white">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <div className="mb-4 text-[15px] font-bold tracking-[0.5px] text-brand-ink">앱 리포트</div>
          <h2 className="mb-6 text-[clamp(26px,4vw,46px)] font-black leading-[1.3] tracking-[-0.5px] text-ink">
            앱으로 더 빠르게,
            <br />
            <span className="text-brand-dark">더 안심되게</span>
          </h2>
          <p className="mb-8 text-[17px] leading-[1.8] text-[#555] md:mb-10 md:text-xl">
            나비케어 앱은 보호자와 매니저를 실시간으로 연결합니다. 병원 과정 하나하나를 투명하게 공유해 드립니다.
          </p>

          <div className="mb-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex items-start gap-4">
                <div className="flex size-[52px] shrink-0 items-center justify-center rounded-[14px] bg-brand text-2xl">{f.icon}</div>
                <div>
                  <div className="mb-1 text-lg font-extrabold text-ink md:text-xl">{f.title}</div>
                  <div className="text-base text-[#666] md:text-[17px]">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <button
              onClick={onAppDownload}
              className="flex items-center justify-center gap-2 rounded-[14px] border-none bg-brand px-[30px] py-[15px] text-lg font-extrabold text-ink md:text-[19px]"
            >
              🍎 App Store 다운로드
            </button>
            <button
              onClick={onAppDownload}
              className="flex items-center justify-center gap-2 rounded-[14px] border-none bg-ink px-[30px] py-[15px] text-lg font-bold text-white md:text-[19px]"
            >
              🤖 Google Play 다운로드
            </button>
          </div>
        </div>

        {/* 휴대폰 목업 */}
        <div className="flex justify-center">
          <div className="w-full max-w-[300px] rounded-[40px] border-[3px] border-[#3a3a3a] bg-[#2a2a2a] p-4 shadow-[0_30px_80px_rgba(0,0,0,0.3)]">
            <div className="min-h-[520px] rounded-[28px] bg-white px-5 py-6">
              <div className="mb-4 flex items-center justify-between text-[13px] text-[#444]">
                <span>9:41 AM</span>
                <span>📶 🔋</span>
              </div>
              <div className="mb-5 flex items-center gap-2">
                <div className="flex size-9 items-center justify-center rounded-[10px] bg-brand text-lg font-black">나</div>
                <div>
                  <div className="text-base font-extrabold text-black">나비케어</div>
                  <div className="text-xs text-[#666]">실시간 리포트</div>
                </div>
              </div>
              {FEED.map((f) => (
                <div key={f.text} className="mb-2.5 rounded-[14px] bg-[#ededed] p-4" style={{ borderLeft: `3px solid ${f.color}` }}>
                  <div className="mb-1 flex items-center justify-between">
                    <span className="text-xs font-bold" style={{ color: f.color }}>
                      {f.type}
                    </span>
                    <span className="text-[11px] text-[#555]">{f.time}</span>
                  </div>
                  <div className="text-sm font-medium text-black">{f.text}</div>
                </div>
              ))}
              <div className="mt-1.5 rounded-[14px] bg-brand p-4">
                <div className="mb-2 text-[13px] font-extrabold text-ink">📋 오늘의 진료 리포트</div>
                <div className="text-xs leading-[1.7] text-brand-deep">
                  병원: 서울아산병원 내과
                  <br />
                  진료의: 박진우 교수
                  <br />
                  처방: 혈압약 30일분
                  <br />
                  다음 예약: 8월 11일
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
