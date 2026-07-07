import { galleryImages } from '../data/gallery'
import './InstagramGallery.css'

function InstagramGallery() {
  return (
    <section className="instagram">
      <div className="instagram__heading">
        <span>Share your setup with</span>
        <h2>#FuniroFurniture</h2>
      </div>
      <div className="instagram__grid">
        {galleryImages.map((item) => (
          <div key={item.id} className={`instagram__item instagram__item--${item.className}`}>
            <img src={item.image} alt="" />
          </div>
        ))}
      </div>
    </section>
  )
}

export default InstagramGallery
