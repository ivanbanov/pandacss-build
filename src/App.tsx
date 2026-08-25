import { Button } from './Button'

export function App() {
  return (
    <main>
      <h1>Hello world</h1>
      <Button>Default</Button>
      <Button visual="outline">Outline small</Button>
      <Button visual="solid" size="lg">
        Solid large
      </Button>
    </main>
  )
}
