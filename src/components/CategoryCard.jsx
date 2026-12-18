import { ArrowUpRight } from 'lucide-react'
import { motion as Motion } from 'motion/react'

export default function CategoryCard({ category, onExplore }) {
  return (
    <Motion.button
      className="category-card"
      type="button"
      onClick={() => onExplore(category.name)}
      whileTap={{ scale: 0.985 }}
    >
      <img src={category.image} alt={category.name} loading="lazy" />
      <span className="category-shade" />
      <span className="category-content">
        <span className="category-name">{category.name}</span>
        <span className="category-link">Explore <ArrowUpRight size={15} /></span>
      </span>
    </Motion.button>
  )
}
