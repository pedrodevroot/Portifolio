import { ThemeProvider } from '@/features/toggle-theme'
import { HomePage } from '@/pages/home'

export function App() {
  return (
    <ThemeProvider>
      <HomePage />
    </ThemeProvider>
  )
}
