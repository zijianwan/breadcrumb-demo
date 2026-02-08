import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import BreadcrumbShowcase from './BreadcrumbShowcase'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BreadcrumbShowcase />
  </StrictMode>,
)
