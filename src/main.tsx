import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// 빌드 때 미리 생성한 HTML(검색엔진용)이 있으면 그 위에 이어서 붙이고, 없으면 새로 그립니다.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
