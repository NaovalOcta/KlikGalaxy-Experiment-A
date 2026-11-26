import { useState } from 'react'
import type { FormEvent } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { parsePrices } from './filters'
import type { Filters, PriceError } from './filters'

export interface BrandOption { id: string; label: string }

export function FilterPanel({ filters, brands, onApply }: {
  filters: Filters
  brands: BrandOption[]
  onApply: (filters: Filters) => void
}) {
  const [error, setError] = useState<PriceError | null>(null)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const input = new FormData(form)
    const range = parsePrices(String(input.get('min')), String(input.get('max')))
    if ('error' in range) {
      setError(range)
      form.querySelector<HTMLInputElement>(`[name="${range.field}"]`)?.focus()
      return
    }
    setError(null)
    onApply({ ...range.prices, brand: String(input.get('brand')) || undefined })
  }

  return (
    <aside id="filter-produk" className="filter-panel" aria-labelledby="judul-filter">
      <h2 id="judul-filter"><SlidersHorizontal size={19} aria-hidden="true" />Filter produk</h2>
      <form onSubmit={submit} aria-label="Filter produk">
        <fieldset>
          <legend>Rentang harga</legend>
          <p id="price-hint" className="filter-hint">Masukkan angka tanpa titik atau koma.</p>
          <div className="price-fields">
            {(['min', 'max'] as const).map((field) => (
              <label key={field} htmlFor={`price-${field}`}>
                {field === 'min' ? 'Minimum' : 'Maksimum'}
                <span className="price-input"><span aria-hidden="true">Rp</span>
                  <input
                    id={`price-${field}`}
                    name={field}
                    inputMode="numeric"
                    defaultValue={filters[field] ?? ''}
                    placeholder={field === 'min' ? '0' : 'Tanpa batas'}
                    aria-invalid={error?.field === field || undefined}
                    aria-describedby={error?.field === field ? 'price-hint price-error' : 'price-hint'}
                  />
                </span>
              </label>
            ))}
          </div>
          {error && <p className="field-error" role="alert" id="price-error">{error.error}</p>}
        </fieldset>
        <label className="brand-field" htmlFor="brand">Merek</label>
        <select id="brand" name="brand" defaultValue={filters.brand ?? ''}>
          <option value="">Semua merek</option>
          {brands.map((brand) => <option value={brand.id} key={brand.id}>{brand.label}</option>)}
        </select>
        <button type="submit" className="button button-primary apply-button">Terapkan filter</button>
      </form>
    </aside>
  )
}
