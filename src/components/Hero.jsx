import heroBg from '../assets/images/hero-bg.jpg'
import heroBgMobile from '../assets/images/hero-bg-mobile.jpg'
import Button from './Button'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <picture>
        <source media="(max-width: 900px)" srcSet={heroBgMobile} />
        <img className="hero__bg" src={heroBg} alt="Living room with rattan chair and plant" />
      </picture>
      <div className="hero__card">
        <span className="hero__eyebrow">New Arrival</span>
        <h1 className="hero__title">Discover Our New Collection</h1>
        <p className="hero__text">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
          tellus, luctus nec ullamcorper mattis.
        </p>
        <Button variant="solid">Buy Now</Button>
      </div>
    </section>
  )
}

export default Hero
