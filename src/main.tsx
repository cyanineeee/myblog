import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// router在main.tsx中挂在引入
// 路由配置在App.tsx中进行
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
