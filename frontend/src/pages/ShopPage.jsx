
import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router'
import { ArrowRight, Search, X } from 'lucide-react'

import ProductCard from '../components/product/ProductCard.jsx'
import { useSiteContent, useProducts } from '../context/siteDataContext.js'

function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const products = useProducts()
  const content = useSiteContent()
  const categories = content?.categories?.length
    ? content.categories
    : [
        { name: 'Diffusers', slug: 'diffusers' },
        { name: 'Signature fragrance oils', slug: 'fragrance-oils' },
        { name: 'Commercial scenting', slug: 'commercial-scenting' },
      ]

  const category = searchParams.get('category')
  const searchTerm = searchParams.get('query') ?? ''
  const rawQuery = searchTerm.trim()

  const [showSuggestions, setShowSuggestions] = useState(false)
  const searchBoxRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(event.target)
      ) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const normalizedQuery = searchTerm.trim().toLowerCase()

  const visibleProducts = products.filter(
    (product) =>
      (!category || product.categorySlug === category) &&
      (!normalizedQuery ||
        `${product.name} ${product.category} ${product.description}`
          .toLowerCase()
          .includes(normalizedQuery))
  )

  const categorySuggestions = normalizedQuery
    ? categories.filter(
        (item) =>
          item.name.toLowerCase().includes(normalizedQuery) ||
          item.slug.toLowerCase().includes(normalizedQuery)
      )
    : categories

  const categoryName = categories.find(
    (item) => item.slug === category
  )?.name

  function handleSelectCategory(slug) {
    const nextParams = new URLSearchParams()

    if (slug) {
      nextParams.set('category', slug)
    }

    setSearchParams(nextParams, { replace: true })
    setShowSuggestions(false)
  }

  function handleSearchChange(event) {
    const value = event.target.value
    const nextParams = new URLSearchParams(searchParams)

    if (value) {
      nextParams.set('query', value)
    } else {
      nextParams.delete('query')
    }

    setSearchParams(nextParams, { replace: true })
    setShowSuggestions(true)
  }

  function handleClearSearch() {
    setShowSuggestions(false)

    if (searchTerm) {
      const nextParams = new URLSearchParams(searchParams)
      nextParams.delete('query')
      setSearchParams(nextParams, { replace: true })
    }
  }

  function handleSearchSubmit(event) {
    event.preventDefault()
    setShowSuggestions(false)
  }

  return (
    <main className="min-h-[65vh] bg-[#fafafa]">

      {/* Shop Header */}
      <div className="border-b border-neutral-200 bg-neutral-50 px-4 py-10 sm:px-8 sm:py-14 xl:px-12">
        <div className="mx-auto max-w-[1600px]">

          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
            The AromaPro Collection
          </p>

          <h1 className="mt-2 font-display text-4xl font-bold uppercase tracking-[-0.03em] text-black sm:text-5xl">
            {rawQuery
              ? `Search: ${rawQuery}`
              : categoryName ?? 'All Products'}
          </h1>

          <p className="mt-3 max-w-lg text-sm text-neutral-600">
            Waterless cold-air diffusers, signature oils, and commercial
            scenting essentials.
          </p>

          {/* Search Bar */}
          <div
            className="relative mt-6 max-w-xl"
            ref={searchBoxRef}
          >
            <form
              className="relative flex items-center"
              onSubmit={handleSearchSubmit}
            >
              <Search
                className="pointer-events-none absolute left-3.5 text-neutral-500"
                size={17}
              />

              <input
                aria-autocomplete="list"
                aria-expanded={showSuggestions}
                aria-label="Search products"
                className="w-full rounded-full border border-neutral-300 bg-white py-3.5 pl-10 pr-10 text-sm text-black outline-none transition placeholder:text-neutral-400 focus:border-black"
                onChange={handleSearchChange}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Search diffusers, fragrance oils, or commercial units..."
                type="text"
                value={searchTerm}
              />

              {searchTerm && (
                <button
                  aria-label="Clear search"
                  className="absolute right-3 flex h-7 w-7 cursor-pointer items-center justify-center text-neutral-500 transition hover:text-black"
                  onClick={handleClearSearch}
                  type="button"
                >
                  <X size={16} />
                </button>
              )}
            </form>

            {/* Search Suggestions */}
            {showSuggestions && (
              <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-xl">

                <div className="border-b border-neutral-100 px-4 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-500">
                  Categories
                </div>

                {categorySuggestions.length ? (
                  <ul className="divide-y divide-neutral-100">

                    {category && !normalizedQuery && (
                      <li>
                        <button
                          className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-xs font-bold uppercase tracking-[0.08em] text-black transition hover:bg-neutral-50"
                          onClick={() => handleSelectCategory('')}
                          type="button"
                        >
                          <span>All Products</span>
                          <ArrowRight
                            className="shrink-0 text-neutral-400"
                            size={14}
                          />
                        </button>
                      </li>
                    )}

                    {categorySuggestions.map((item) => (
                      <li key={item.slug}>
                        <button
                          className={`flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-xs font-bold uppercase tracking-[0.08em] transition hover:bg-neutral-50 ${
                            category === item.slug
                              ? 'bg-neutral-50 text-black'
                              : 'text-neutral-800'
                          }`}
                          onClick={() => handleSelectCategory(item.slug)}
                          type="button"
                        >
                          <span>{item.name}</span>
                          <ArrowRight
                            className="shrink-0 text-neutral-400"
                            size={14}
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-4 py-4 text-xs text-neutral-500">
                    No matching categories found for &ldquo;{rawQuery}&rdquo;.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Product Listing */}
      <section className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 sm:py-10 lg:px-7 xl:px-3">

        {/* Product Count */}
        <div className="mb-7 flex items-center justify-between border-b border-neutral-200 pb-4 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500">
          <span>
            {visibleProducts.length}{' '}
            {visibleProducts.length === 1 ? 'Product' : 'Products'}
          </span>

          <span>Prices in AUD</span>
        </div>

        {visibleProducts.length ? (
          <div className="grid grid-cols-2 items-stretch gap-x-4 gap-y-6 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-8">

            {visibleProducts.map((product) => (
              <div className="flex min-w-0" key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}

          </div>
        ) : (
          <div className="flex min-h-[300px] flex-col items-center justify-center px-6 text-center">

            <h2 className="font-display text-2xl font-bold uppercase text-black">
              Nothing found just yet.
            </h2>

            <p className="mt-2 text-sm text-neutral-600">
              Try a different search or browse the full collection.
            </p>

            <button
              className="mt-6 cursor-pointer rounded-full bg-black px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
              onClick={handleClearSearch}
              type="button"
            >
              Browse All Products
            </button>
          </div>
        )}
      </section>
    </main>
  )
}

export default ShopPage
