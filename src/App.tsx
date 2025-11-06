import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import KeyboardShield from './components/KeyboardShield'

function App() {
  const [count, setCount] = useState(0)
  const [shield, setShield] = useState(true)
  const focusRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    focusRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <>
      <KeyboardShield active={shield} />
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card" ref={focusRef} tabIndex={0} onClick={() => setShield(true)}>
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <div style={{ marginTop: 12 }}>
          <label style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
            <input type="checkbox" checked={shield} onChange={(e) => setShield(e.target.checked)} />
            Keyboard shield active
          </label>
        </div>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
