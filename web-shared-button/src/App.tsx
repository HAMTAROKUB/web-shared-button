import { ButtonPrimary } from '../packages/button-primary/src/ButtonPrimary'
import { ButtonSuccess } from '../packages/button-success/src/ButtonSuccess'
import { ButtonDanger } from '../packages/button-danger/src/ButtonDanger'
import './App.css'

function App() {
  return (
    <section id="center">
      <h1>Shared Button Demo</h1>
      <p>3 packages, 3 colors</p>

      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px' }}>
        <ButtonPrimary onClick={() => alert('Primary clicked!')}>
          Primary
        </ButtonPrimary>

        <ButtonSuccess onClick={() => alert('Success clicked!')}>
          Success
        </ButtonSuccess>

        <ButtonDanger onClick={() => alert('Danger clicked!')}>
          Danger
        </ButtonDanger>
      </div>
    </section>
  )
}

export default App
