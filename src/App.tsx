import heroImage from './assets/portfolio-hero.png'
import './App.css'

function App() {
  return (
    <main className="landing-page">
      <img
        className="landing-page__artwork"
        src={heroImage}
        alt="Illustrated portfolio landing page for Derick Castillo, showing portfolio navigation, a portrait, and a cappuccino."
      />
    </main>
  )
}

export default App
