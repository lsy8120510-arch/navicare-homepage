import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

/** 빌드 시 검색엔진(네이버·구글)이 읽을 수 있도록 첫 화면 HTML을 미리 생성합니다. */
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
