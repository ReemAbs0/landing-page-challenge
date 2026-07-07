import { CartIcon, ShareIcon, CompareIcon, HeartIcon } from './Icons'
import { formatPrice } from '../data/products'
import './ProductCard.css'

function ProductCard({ product }) {
  const { name, description, price, originalPrice, badge, image } = product

  return (
    <article className="product-card">
      <div className="product-card__media">
        <img src={image} alt={name} />
        {badge && (
          <span className={`product-card__badge product-card__badge--${badge.type}`}>
            {badge.label}
          </span>
        )}
        <div className="product-card__overlay">
          <button type="button" className="product-card__cart">
            <CartIcon width={18} height={18} /> Add to cart
          </button>
          <div className="product-card__actions">
            <button type="button">
              <ShareIcon width={16} height={16} /> Share
            </button>
            <button type="button">
              <CompareIcon width={16} height={16} /> Compare
            </button>
            <button type="button">
              <HeartIcon width={16} height={16} /> Like
            </button>
          </div>
        </div>
      </div>
      <div className="product-card__body">
        <h3>{name}</h3>
        <p>{description}</p>
        <div className="product-card__price">
          <span>{formatPrice(price)}</span>
          {originalPrice && <s>{formatPrice(originalPrice)}</s>}
        </div>
      </div>
    </article>
  )
}

export default ProductCard
