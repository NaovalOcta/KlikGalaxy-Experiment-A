import { useEffect } from 'react'
import { ArrowRight, Cable, ChevronRight, Cpu, Grid2X2, HardDrive, Info, Laptop, Megaphone } from 'lucide-react'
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
          <p className="eyebrow hero-kicker">Katalog komputer &amp; perangkat IT</p>
          <h1 id="judul-beranda">Temukan perangkat<br className="hero-break" /> yang Anda cari.</h1>
          <SearchForm />
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-ring art-ring-outer" />
          <div className="art-ring art-ring-inner" />
          <div className="art-tile art-main"><Laptop size={115} strokeWidth={1.05} /></div>
          <div className="art-tile art-drive"><HardDrive size={30} strokeWidth={1.5} /></div>
          <div className="art-tile art-chip"><Cpu size={34} strokeWidth={1.5} /></div>
          <span className="art-dot" />
        </div>
      </section>

      <section id="kategori" tabIndex={-1} className="shell category-section" aria-labelledby="judul-kategori">
        <div className="section-heading">
          <h2 id="judul-kategori">Jelajahi kategori</h2>
          <p>Pilih kelompok produk untuk melihat pilihan yang tersedia.</p>
        </div>
        <div className="category-grid grid">
          {categories.map((category) => {
            const Icon = categoryIcons[category.id as keyof typeof categoryIcons] ?? Grid2X2
            const path = `/kategori/${category.id}`
            return (
              <article className={`category-card tone-${category.id}`} key={category.id}>
                <h3>
                  <Link to={path} className="category-card-top">
                    <span className="category-icon"><Icon size={25} aria-hidden="true" /></span>
                    <span>{category.label}<small>{productsInCategory(category).length} produk</small></span>
                    <span className="category-arrow"><ArrowRight size={20} aria-hidden="true" /></span>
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
        <article className="support-item">
          <Megaphone size={21} aria-hidden="true" />
          <div><h2>Promosi</h2><p>Informasi promosi belum tersedia di katalog ini.</p></div>
        </article>
        <article className="support-item">
          <Info size={21} aria-hidden="true" />
          <div><h2>Informasi katalog</h2><p>Harga pada katalog ini merupakan harga simulasi.</p></div>
        </article>
      </section>
    </main>
  )
}
