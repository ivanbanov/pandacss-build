import { css } from '../styled-system/css'
import { Button } from './Button'

export function App() {
  return (
    <main className={css({ display: 'flex', flexDirection: 'column', gap: '4', padding: '8' })}>
      <h1 className={css({ fontSize: '3xl', fontWeight: 'bold' })}>Hello world</h1>
      <div className={css({ display: 'flex', gap: '3', alignItems: 'center' })}>
        <Button>Default (solid / sm)</Button>
        <Button visual="outline">Outline sm</Button>
        <Button visual="solid" size="lg">
          Solid lg
        </Button>
      </div>
    </main>
  )
}
