import { useEffect } from 'react'
import { ArrowRight, Cable, ChevronRight, Cpu, Grid2X2, Info, Laptop } from 'lucide-react'
import { Link } from 'react-router'
import { categories, productsInCategory } from './catalog'
import { SearchForm } from './SearchForm'

const categoryIcons = { laptop: Laptop, 'komponen-pc': Cpu, aksesori: Cable }

export function HomePage() {
  useEffect(() => { document.title = 'KlikGalaxy · Katalog Komputer & Perangkat IT' }, [])

  return (
    <main id="konten" tabIndex={-1}>
      <section className="hero shell" aria-labelledby="judul-beranda">
        <div className="hero-content">
          <h1 id="judul-beranda">Temukan perangkat<br className="hero-break" /> yang Anda cari.</h1>
          <p className="hero-description">Cari laptop, komponen PC, dan aksesori komputer.</p>
          <SearchForm />
        </div>
        <img className="hero-art" src={`${import.meta.env.BASE_URL}catalog-blueprint.svg`} alt="" width="660" height="360" />
      </section>

      <section id="kategori" tabIndex={-1} className="shell category-section" aria-labelledby="judul-kategori">
        <div className="section-heading">
          <h2 id="judul-kategori">Jelajahi kategori</h2>
        </div>
        <div className="category-grid grid">
          {categories.map((category) => {
            const Icon = categoryIcons[category.id as keyof typeof categoryIcons] ?? Grid2X2
            const path = `/kategori/${category.id}`
            return (
              <article className={`category-card tone-${category.id}`} key={category.id}>
                <h3>
                  <Link to={path} className="category-card-top">
                    <span>{category.label}<small>{productsInCategory(category).length} produk</small></span>
                    <span className="category-arrow"><ArrowRight size={20} aria-hidden="true" /></span>
                    <Icon className="category-icon" size={66} strokeWidth={1.25} aria-hidden="true" />
                  </Link>
                </h3>
                {category.children.length > 0 && (
                  <ul className="category-children">
                    {category.children.map((subcategory) => (
                      <li key={subcategory.id}>
                        <Link to={`${path}/${subcategory.id}`}>
                          {subcategory.label}<ChevronRight size={16} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            )
          })}
        </div>
      </section>

      <section className="shell support-section" aria-label="Promosi dan informasi katalog">
        <Info size={17} aria-hidden="true" />
        <p>Harga katalog merupakan harga simulasi.</p>
        <p>Informasi promosi belum tersedia.</p>
      </section>
    </main>
  )
}
