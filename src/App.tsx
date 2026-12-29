import landscapeHeroImage from './assets/portfolio-hero-landscape.png'
import desktopHeroImage from './assets/portfolio-hero.png'
import portraitHeroImage from './assets/portfolio-hero-portrait.png'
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
          alt="Illustrated portfolio landing page for Derick Castillo, showing portfolio navigation, a portrait, and a cappuccino."
        />
      </picture>
    </main>
  )
}

export default App
