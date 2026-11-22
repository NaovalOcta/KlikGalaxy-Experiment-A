import { useState } from 'react'
import type { FormEvent } from 'react'
import { Search } from 'lucide-react'
import { useNavigate } from 'react-router'

export function SearchForm({ initialQuery = '' }: { initialQuery?: string }) {
  const [draft, setDraft] = useState(initialQuery)
  const [showError, setShowError] = useState(false)
  const navigate = useNavigate()

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = draft.trim().replace(/\s+/g, ' ')
    if (!query) {
      setShowError(true)
      event.currentTarget.querySelector('input')?.focus()
      return
    }
    setDraft(query)
    void navigate(`/cari?${new URLSearchParams({ q: query })}`)
  }

  return (
    <form role="search" onSubmit={submit} className="search-form">
      <label htmlFor="kata-kunci" className="search-label">Cari produk</label>
      <div className="search-input-row">
        <Search size={21} aria-hidden="true" className="search-field-icon" />
        <input
          id="kata-kunci"
          type="search"
          name="q"
          value={draft}
          placeholder="Nama, merek, atau model"
          autoComplete="off"
          aria-invalid={showError || undefined}
          aria-describedby={showError ? 'search-error' : undefined}
          onChange={(event) => { setDraft(event.target.value); setShowError(false) }}
        />
        <button type="submit" className="button button-search">Cari<span className="sr-only"> produk</span></button>
      </div>
      {showError && <p id="search-error" role="alert" className="search-error">Masukkan nama, jenis, atau model produk.</p>}
    </form>
  )
}
