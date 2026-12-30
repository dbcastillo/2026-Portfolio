import landscapeHeroImage from './assets/hero-landscape.png'
import desktopHeroImage from './assets/hero.png'
import portraitHeroImage from './assets/hero-portrait.png'
import './App.css'

function App() {
  return (
    <main className="landing-page">
      <picture className="landing-page__artwork">
        <source
          media="(orientation: portrait) and (max-width: 767px)"
          srcSet={portraitHeroImage}
        />
        <source
          media="(orientation: landscape) and (max-width: 1000px) and (max-height: 600px)"
          srcSet={landscapeHeroImage}
        />
        <img
          src={desktopHeroImage}
          alt="Illustrated portfolio landing page for Derick Castillo, featuring portfolio navigation, a portrait, and a Learn More button."
        />
      </picture>
    </main>
  )
}

export default App
