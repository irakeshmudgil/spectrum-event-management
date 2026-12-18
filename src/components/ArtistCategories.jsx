import { ArrowUpRight } from 'lucide-react'
import { categories } from '../data/categories'
import CategoryCard from './CategoryCard'

export default function ArtistCategories({ openModal }) {
  return (
    <section className="artists-section" id="artists">
      <div className="section-shell">
        <div className="section-heading">
          <div><p className="eyebrow">Discover talent</p><h2>Find the Perfect Artist</h2></div>
          <p className="section-subtitle">From captivating performances to unforgettable entertainment, discover talent that brings your vision to life.</p>
        </div>
        <div className="category-grid">
          {categories.map((category) => <CategoryCard key={category.name} category={category} onExplore={openModal} />)}
        </div>
        <div className="section-action">
          <button className="text-link" type="button" onClick={() => openModal('All artists')}>View All Artists <ArrowUpRight size={18} /></button>
        </div>
      </div>
    </section>
  )
}
