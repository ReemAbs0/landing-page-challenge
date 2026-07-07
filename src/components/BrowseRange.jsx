import SectionHeading from './SectionHeading'
import RangeCard from './RangeCard'
import { categories } from '../data/categories'
import './BrowseRange.css'

function BrowseRange() {
  return (
    <section className="browse-range container">
      <SectionHeading
        title="Browse The Range"
        subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit."
      />
      <div className="browse-range__grid">
        {categories.map((category) => (
          <RangeCard key={category.id} image={category.image} name={category.name} />
        ))}
      </div>
    </section>
  )
}

export default BrowseRange
