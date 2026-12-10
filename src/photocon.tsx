import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Photocon from './components/Photocon'
import './index.css'

/** フォトコン特設ページ（本番版）。集会ページと同じく合言葉の門はありません。 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Photocon />
  </StrictMode>,
)
