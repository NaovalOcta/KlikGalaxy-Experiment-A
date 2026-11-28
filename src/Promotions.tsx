import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'
import { assets, assetUrl, simulatedPromotions } from './storefront'

function Campaign({ promotion, featured = false }: {
  promotion: (typeof simulatedPromotions)[number]
  featured?: boolean
}) {
  const artwork = assets.get(promotion.asset_id)

  return (
    <article className={`campaign campaign-${promotion.asset_id}${featured ? ' campaign-featured' : ''}`}>
      <div className="campaign-copy">
        <h3>{promotion.title}</h3>
        <p>{promotion.subtitle}</p>
        <Link to={promotion.supported_destination} className="campaign-link">
          {promotion.cta_label}<ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
      {artwork && (
        <img className="campaign-art" src={assetUrl(artwork)} alt="" width={artwork.width} height={artwork.height}
          loading={featured ? 'eager' : 'lazy'} decoding="async" />
      )}
    </article>
  )
}

export function Promotions() {
  const [featured, ...supporting] = simulatedPromotions
  const visiblePromotions = supporting.slice(0, 2)
  const otherPromotions = supporting.slice(2)

  return (
    <section className="storefront-section" aria-labelledby="judul-promosi">
      <div className="section-heading section-heading-split">
        <h2 id="judul-promosi">Inspirasi belanja</h2>
        <p>Materi promosi simulasi untuk prototipe akademik.</p>
      </div>
      <div className="campaign-layout">
        {featured && <Campaign promotion={featured} featured />}
        <div className="campaign-supporting">
          {visiblePromotions.map((promotion) => <Campaign key={promotion.promotion_id} promotion={promotion} />)}
        </div>
      </div>
      {otherPromotions.length > 0 && (
        <details className="more-campaigns">
          <summary>Inspirasi lainnya</summary>
          <div className="campaign-extra">
            {otherPromotions.map((promotion) => <Campaign key={promotion.promotion_id} promotion={promotion} />)}
          </div>
        </details>
      )}
    </section>
  )
}
