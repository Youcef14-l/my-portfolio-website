import { Analytics } from '@vercel/analytics/react'
import Portfolio from './components/Portfolio.jsx'

export default function App() {
  return (
    <>
      <Portfolio />
      {/* Vercel Analytics only runs in the production build */}
      {import.meta.env.PROD && <Analytics />}
    </>
  )
}
