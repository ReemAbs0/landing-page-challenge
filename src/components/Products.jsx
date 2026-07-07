import SectionHeading from './SectionHeading'
import ProductCard from './ProductCard'
import Button from './Button'
import { products } from '../data/products'
import './Products.css'

function Products() {
  return (
    <section className="products container">
      <SectionHeading title="Our Products" />
      <div className="products__grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Button variant="outline" className="products__more">
        Show More
      </Button>
    </section>
  )
}

export default Products
