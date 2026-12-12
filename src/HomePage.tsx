import { useEffect } from 'react'
import { ArrowRight, ChevronRight, Info } from 'lucide-react'
import { Link } from 'react-router'
import { categories, productsInCategory } from './catalog'
import { ProductCard } from './ProductCard'
import { Promotions } from './Promotions'
import { assetUrl, categoryArtwork, productShelves } from './storefront'

export function HomePage() {
  useEffect(() => { document.title = 'KlikGalaxy · Katalog Komputer & Perangkat IT' }, [])

  return (
    <main id="konten" className="shell storefront" tabIndex={-1}>
      <section id="kategori" tabIndex={-1} className="category-section" aria-labelledby="judul-kategori">
        <div className="section-heading">
          <h1 id="judul-kategori">Jelajahi kategori</h1>
          <p>Telusuri laptop, komponen PC, dan aksesori komputer.</p>
        </div>
        <div className="category-grid grid">
          {categories.map((category) => {
            const artwork = categoryArtwork.get(category.id)
            const path = `/kategori/${category.id}`
            return (
              <article className={`category-card tone-${category.id}`} key={category.id}>
                <h3>
                  <Link to={path} className="category-card-top">
                    <span className="category-name">{category.label}<small>{productsInCategory(category).length} produk</small></span>
                    {artwork && <img className="category-art" alt="" src={assetUrl(artwork)} width={artwork.width} height={artwork.height} />}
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

      <Promotions />

      {productShelves.map((shelf) => (
        <section className="storefront-section" key={shelf.subcategory_id} aria-labelledby={`rak-${shelf.subcategory_id}`}>
          <div className="section-heading section-heading-split">
            <h2 id={`rak-${shelf.subcategory_id}`}>{shelf.title}</h2>
            <Link className="shelf-link" to={`/kategori/${shelf.category_id}/${shelf.subcategory_id}`}
              aria-label={`Lihat semua ${shelf.title}`}>
              Lihat semua <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <ul className="product-grid shelf-grid" aria-label={`Pilihan ${shelf.title}`}>
            {shelf.products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} categoryLabel={shelf.title}
                  focusId={`product-card-home-${shelf.subcategory_id}-${product.id}`} />
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="catalog-note" aria-labelledby="tentang-katalog">
        <Info size={23} aria-hidden="true" />
        <div>
          <h2 id="tentang-katalog">Tentang katalog</h2>
          <p>Cari menurut nama atau model, lalu gunakan filter harga dan merek di daftar produk. Harga katalog adalah simulasi. Visual produk berupa ilustrasi representatif.</p>
        </div>
      </section>
    </main>
  )
}
