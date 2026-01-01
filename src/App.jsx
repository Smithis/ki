import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { topStylesProducts } from './data/products.js'
import { headerLinks } from './data/navigation.js'
import { heroSlides } from './data/hero.js'
import { valueProps } from './data/valueProps.js'
import AppDownloadBanner from './components/AppDownloadBanner.jsx'
import ProductCard from './components/ProductCard.jsx'

 

const universalImage = 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=700&q=80'

const tidyPrice = (value) => {
  if (typeof value === 'number') {
    return `₹ ${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }

  if (typeof value === 'string') {
    return value
  }

  return '₹ 0.00'
}

 

const collectionTiles = [
  {
    label: 'Necklaces',
    tag: 'Limited Time Offer',
    image: universalImage,
  },
  {
    label: 'Bracelets',
    tag: 'Buy 1 Get 1',
    image: universalImage,
  },
  {
    label: 'Earrings',
    tag: 'Best Seller',
    image: universalImage,
  },
  {
    label: 'Rings',
    tag: 'Trending',
    image: universalImage,
  },
]

const stories = [
  {
    title: 'Styling Diaries',
    description: 'See how influencers elevate daily fits with demi-fine pieces.',
    image: universalImage,
  },
  {
    title: 'Community Spotlight',
    description: 'Real stories from women embracing slow luxury everyday.',
    image: universalImage,
  },
  {
    title: 'Jewellery Care 101',
    description: 'Everything you need to keep PALMONAS jewellery gleaming.',
    image: universalImage,
  },
]

const socialPosts = [
  {
    caption: 'Layered chains kind of day ✨',
    image: universalImage,
  },
  {
    caption: 'Brunch looks with PALMONAS girls',
    image: universalImage,
  },
  {
    caption: 'Unboxing the Luxe Gift Kit',
    image: universalImage,
  },
  {
    caption: 'Office to cocktails in one switch',
    image: universalImage,
  },
]

const footerLinks = [
  {
    heading: 'Customer Care',
    links: ['Shipping & Returns', 'Track Order', 'Book Styling Session', 'FAQs & Support'],
  },
  {
    heading: 'About',
    links: ['Our Story', 'Sustainability', 'Careers', 'Press'],
  },
  {
    heading: 'Policies',
    links: ['Privacy Policy', 'Terms & Conditions', 'Refund Policy', 'Warranty'],
  },
]

const topStyleTabs = ['ALL', 'NECKLACES', 'BRACELETS', 'EARRINGS', 'RINGS', 'MENS', 'MANGALSUTRA']

const productHighlights = [
  { icon: '🛡️', title: 'Lifetime Warranty' },
  { icon: '🧴', title: 'Skin Safe Jewellery' },
  { icon: '💛', title: '18K Gold Tone Plated' },
]

const deliveryPromises = [
  { icon: '↩️', title: '2 Days Return' },
  { icon: '🔁', title: '10 Days Exchange' },
  { icon: '💵', title: 'Cash On Delivery' },
]
function App() {
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [searchInput, setSearchInput] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  

  const searchResults = searchTerm
    ? topStylesProducts.filter((product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : []

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    const trimmed = searchInput.trim()
    if (trimmed) {
      setSelectedProduct(null)
      setSearchTerm(trimmed)
    } else {
      setSearchTerm('')
    }
  }

  const handleClearSearch = () => {
    setSearchTerm('')
    setSearchInput('')
  }

  return (
    <div className="min-h-screen bg-white font-primary text-brand-primary">
      <div className="bg-black py-2 text-center text-[11px] uppercase tracking-[0.35em] text-white">
        Buy 4 for ₹999 each | Use code : <span className="rounded-full bg-[#E44734] px-3 py-1 text-white">MFGA4</span>
      </div>

      <header className="sticky top-0 z-40 border-b border-brand-secondary bg-white">
        <div className="container flex flex-col gap-3 py-4">
          <div className="flex items-center justify-between gap-6">
            <span className="text-2xl font-semibold uppercase tracking-[0.45em] text-brand-primary">PALMONAS</span>
            <div className="hidden flex-1 items-center justify-center lg:flex">
              <form
                onSubmit={handleSearchSubmit}
                className="flex w-full max-w-xl items-center gap-3 rounded-full border border-brand-primary/15 bg-brand-cream px-5 py-2"
              >
                <input
                  type="search"
                  placeholder="Search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  className="w-full bg-transparent text-sm text-brand-primary placeholder:text-brand-primary/40 focus:outline-none"
                />
                <button className="text-brand-primary/60 transition hover:text-brand-primary" aria-label="Search" type="submit">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </button>
              </form>
            </div>
            <div className="flex items-center gap-4 text-brand-primary">
              <button className="hidden rounded-full border border-brand-primary px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.35em] transition hover:bg-brand-primary hover:text-white lg:inline-flex">
                Book Styling
              </button>
              <button className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-primary/15 text-brand-primary transition hover:text-brand-primary/80" aria-label="Wishlist">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
              <div className="relative">
                <button
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-primary/15 text-brand-primary transition hover:text-brand-primary/80"
                  aria-label="Cart"
                  onClick={() => setIsCartOpen(true)}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 6h15l-1.5 9h-12z" />
                    <circle cx="9" cy="20" r="1" />
                    <circle cx="18" cy="20" r="1" />
                  </svg>
                </button>
                <span className="absolute -right-2 -top-2 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-black text-[11px] text-white">
                  0
                </span>
              </div>
            </div>
          </div>
          <div className="lg:hidden">
            <form
              onSubmit={handleSearchSubmit}
              className="flex w-full items-center gap-3 rounded-full border border-brand-primary/15 bg-brand-cream px-4 py-2"
            >
              <input
                type="search"
                placeholder="Search"
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
                className="w-full bg-transparent text-sm text-brand-primary placeholder:text-brand-primary/40 focus:outline-none"
              />
              <button className="text-brand-primary/60 transition hover:text-brand-primary" aria-label="Search" type="submit">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
            </form>
          </div>
          <nav className="flex flex-wrap items-center justify-center gap-5 text-[13px] font-semibold uppercase tracking-[0.26em] text-brand-primary/80">
            {headerLinks.map(({ label, badge }) => (
              <div key={label} className="flex items-center gap-2">
                <a href="#" className="transition hover:text-brand-primary">
                  {label}
                </a>
                {badge && (
                  <span className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] ${
                    badge === 'Luxe' ? 'bg-[#F0D95F] text-black' : 'bg-[#6496FF] text-white'
                  }`}>
                    {badge}
                  </span>
                )}
              </div>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {searchTerm ? (
          <section className="bg-white">
            <div className="border-b border-brand-secondary bg-black py-10 text-center text-white">
              <h1 className="text-2xl font-semibold uppercase tracking-[0.35em]">
                Search Results for: “{searchTerm}”
              </h1>
              <button
                type="button"
                onClick={handleClearSearch}
                className="mt-4 text-xs font-semibold uppercase tracking-[0.3em] text-white/70 underline"
              >
                Clear Search
              </button>
            </div>
            <div className="container py-12">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <button className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand-primary">
                  <span>☰</span> Filter
                </button>
                <div className="flex items-center gap-2 text-sm text-brand-primary/60">
                  <span>Relevance</span>
                  <span>▾</span>
                </div>
              </div>
              {searchResults.length === 0 ? (
                <div className="py-20 text-center text-sm text-brand-primary/60">
                  No products found for “{searchTerm}”.
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
                  {searchResults.map((product) => (
                    <ProductCard key={product.name} product={product} onSelect={setSelectedProduct} />
                  ))}
                </div>
              )}
            </div>
          </section>
        ) : selectedProduct ? (
          <section className="container py-16">
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              className="mb-6 text-sm font-semibold uppercase tracking-[0.3em] text-brand-primary transition hover:text-brand-primary/70"
            >
              ← Back to Top Styles
            </button>
            <div className="grid gap-12 lg:grid-cols-[1.1fr,0.9fr]">
              <div className="space-y-4">
                <div className="relative w-full border border-brand-secondary bg-brand-cream p-6">
                  <span className="absolute right-6 top-6 rounded-full bg-white px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.35em] text-brand-primary shadow">
                    Buy 1 Get 1
                  </span>
                  <img src={selectedProduct.image} alt={selectedProduct.name} loading="lazy" className="mx-auto h-[460px] w-full object-contain" />
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-start justify-between gap-6">
                  <div className="space-y-2">
                    <h1 className="text-2xl font-semibold text-brand-primary">{selectedProduct.name}</h1>
                    <div className="flex items-end gap-2 text-sm text-brand-primary/60">
                      <span>MRP <del>{selectedProduct.original}</del></span>
                      <span className="font-semibold text-brand-primary">{selectedProduct.price}</span>
                      <span className="rounded bg-black px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                        Save 30%
                      </span>
                    </div>
                    <p className="text-xs text-brand-primary/50">Inclusive of all taxes</p>
                    <p className="text-xs text-brand-primary/50">SKU {selectedProduct.detail?.sku}</p>
                  </div>
                  <div className="text-right text-sm text-brand-primary">
                    <p className="font-semibold">{selectedProduct.detail?.rating} ★</p>
                    <p className="text-xs text-brand-primary/50">({selectedProduct.detail?.reviews})</p>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-[#0B8A00]">
                  {selectedProduct.detail?.offers.map((offer) => (
                    <p key={offer}>{offer}</p>
                  ))}
                </div>

                <div className="space-y-3 text-sm text-brand-primary">
                  <p className="flex items-center gap-2 text-brand-primary/70">
                    <span className="h-3 w-3 rounded-full bg-[#4CAF50]" /> In stock - ready to ship
                  </p>
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-brand-primary/60">{selectedProduct.detail?.metalLabel}</p>
                    <div className="mt-2 flex gap-3">
                      {selectedProduct.metals.map((metal) => (
                        <span
                          key={metal}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-primary/20 bg-white text-[10px] font-semibold uppercase text-brand-primary"
                        >
                          {metal.split(' ')[0]}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button className="flex flex-1 items-center justify-center gap-3 bg-black px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-white transition hover:bg-brand-charcoal">
                    Add to Bag
                    <span aria-hidden>→</span>
                  </button>
                  <button className="flex flex-1 items-center justify-center bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-black transition hover:bg-brand-primary hover:text-white">
                    Buy It Now
                  </button>
                  <button className="flex h-12 w-12 items-center justify-center border border-brand-primary/20 text-brand-primary transition hover:text-brand-primary/70" aria-label="Add to wishlist">
                    ♡
                  </button>
                </div>

                <div className="space-y-3">
                  {selectedProduct.detail?.sections.map((section) => (
                    <details key={section.title} className="border border-brand-secondary px-4 py-3 text-sm text-brand-primary">
                      <summary className="flex cursor-pointer items-center justify-between font-semibold uppercase tracking-[0.3em]">
                        {section.title}
                        <span aria-hidden>+</span>
                      </summary>
                      <p className="mt-3 text-xs leading-relaxed text-brand-primary/70">{section.content}</p>
                    </details>
                  ))}
                </div>

                <div className="grid gap-4 rounded border border-brand-secondary bg-brand-cream p-6 text-center text-sm text-brand-primary/80 md:grid-cols-3">
                  {productHighlights.map(({ icon, title }) => (
                    <div key={title} className="space-y-2">
                      <div className="text-2xl">{icon}</div>
                      <p>{title}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded border border-brand-secondary p-6 text-sm text-brand-primary">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold uppercase tracking-[0.3em]">Estimated Delivery Date</p>
                    <button className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-primary/70">Check Pincode</button>
                  </div>
                  <div className="mt-4 grid gap-4 text-center text-xs uppercase tracking-[0.25em] text-brand-primary/70 sm:grid-cols-3">
                    {deliveryPromises.map(({ icon, title }) => (
                      <div key={title} className="flex flex-col items-center gap-2">
                        <span className="text-xl">{icon}</span>
                        <span>{title}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <>
            <section className="relative bg-brand-blush">
              <div className="container relative grid gap-10 pb-16 pt-10 lg:grid-cols-2 lg:items-center lg:gap-12 lg:py-20">
                <div className="flex flex-col gap-6">
                  <Swiper
                    modules={[Pagination, Autoplay]}
                    pagination={{ clickable: true }}
                    autoplay={{ delay: 3500, disableOnInteraction: false }}
                    loop
                    autoHeight
                    className="!pb-10"
                  >
                    {heroSlides.map((slide, index) => (
                      <SwiperSlide key={`${slide.title}-${index}`}>
                        <div className="space-y-6">
                          <p className="text-[11px] uppercase tracking-[0.5em] text-brand-primary/70">{slide.eyebrow}</p>
                          <h1 className="font-display text-[36px] md:text-[42px] lg:text-[48px] font-semibold capitalize leading-[1.2] text-brand-primary">{slide.title}</h1>
                          <p className="max-w-lg text-sm text-brand-primary/70">{slide.copy}</p>
                          <div className="flex flex-col gap-3 sm:flex-row">
                            <button className="rounded-full bg-brand-primary px-7 py-2.5 text-[10px] font-semibold uppercase tracking-[0.32em] text-white transition hover:bg-brand-charcoal">{slide.ctaPrimary}</button>
                            <button className="rounded-full border border-brand-primary px-7 py-2.5 text-[10px] font-semibold uppercase tracking-[0.32em] text-brand-primary transition hover:bg-brand-primary hover:text-white">{slide.ctaSecondary}</button>
                          </div>
                          <div className="flex flex-wrap gap-6 border-t border-brand-primary/10 pt-6 text-xs uppercase tracking-[0.35em] text-brand-primary/70">
                            <span>Express Shipping</span>
                            <span>Cash on Delivery</span>
                            <span>Easy Returns</span>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
                <div className="flex justify-center lg:block">
                  <div className="aspect-[4/5] w-[88%] max-w-[420px] overflow-hidden border-4 border-white shadow-2xl sm:aspect-[4/5] sm:w-[70%] lg:h-full lg:w-full lg:aspect-auto">
                    <Swiper modules={[Pagination, Autoplay]} autoplay={{ delay: 3500, disableOnInteraction: false }} loop className="h-full">
                      {heroSlides.map((slide, index) => (
                        <SwiperSlide key={`${slide.image}-${index}`} className="h-full">
                          <img src={slide.image} alt={slide.title} loading="lazy" className="h-full w-full object-cover" />
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                </div>
              </div>
            </section>

            <section className="border-y border-brand-secondary bg-white">
              <div className="container grid gap-5 py-12 md:grid-cols-2 lg:grid-cols-4">
                {valueProps.map((item) => (
                  <article key={item.title} className="flex gap-4 rounded-3xl border border-brand-secondary/70 bg-brand-cream p-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow">
                      <img src={item.icon} alt="" loading="lazy" className="h-10 w-10 object-contain" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-primary">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-brand-primary/70">{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="bg-brand-cream">
              <div className="container py-14">
                <div className="mb-10 flex flex-col gap-4 text-center">
                  <p className="text-[11px] uppercase tracking-[0.6em] text-brand-primary/60">Shop by Category</p>
                  <h2 className="font-display text-[28px] md:text-[32px] font-semibold text-brand-primary">Curated collections for every mood</h2>
                </div>
                <div className="relative">
                  <div className="hidden gap-5 md:grid md:grid-cols-2 lg:grid-cols-4">
                    {collectionTiles.map((tile) => (
                      <article key={tile.label} className="group relative overflow-hidden bg-white shadow">
                        <img src={tile.image} alt={tile.label} loading="lazy" className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
                        <div className="absolute inset-x-6 top-6 flex justify-between text-[10px] font-semibold uppercase tracking-[0.35em] text-brand-primary">
                          <span className="rounded-full bg-white/90 px-3 py-1">{tile.tag}</span>
                          <span>→</span>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-6">
                          <p className="text-lg font-semibold text-white">{tile.label}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                  <div className="md:hidden">
                    <Swiper
                      modules={[Pagination]}
                      pagination={{ clickable: true }}
                      spaceBetween={16}
                      slidesPerView={1.2}
                      className="!pb-8"
                    >
                      {collectionTiles.map((tile) => (
                        <SwiperSlide key={tile.label}>
                          <article className="group relative h-72 w-full overflow-hidden bg-white shadow">
                            <img src={tile.image} alt={tile.label} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                            <div className="absolute inset-x-4 top-4 flex justify-between text-[10px] font-semibold uppercase tracking-[0.35em] text-brand-primary">
                              <span className="rounded-full bg-white/90 px-3 py-1">{tile.tag}</span>
                              <span>→</span>
                            </div>
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4">
                              <p className="text-base font-semibold text-white">{tile.label}</p>
                            </div>
                          </article>
                        </SwiperSlide>
                      ))}
                    </Swiper>
                  </div>
                </div>
              </div>
            </section>

            <section className="container py-14">
              <div className="text-center">
                <h2 className="font-display text-sm font-semibold uppercase tracking-[0.38em] text-brand-primary">Palmonas Top Styles</h2>
              </div>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {topStyleTabs.map((tab, index) => (
                  <button
                    key={tab}
                    className={`min-w-[120px] rounded-full border border-brand-primary/15 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.28em] transition ${
                      index === 0
                        ? 'bg-brand-primary text-white'
                        : 'bg-white text-brand-primary/70 hover:border-brand-primary/40 hover:text-brand-primary'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
                {topStylesProducts.map((product) => (
                  <ProductCard key={product.name} product={product} onSelect={setSelectedProduct} />
                ))}
              </div>
            </section>

            <section className="bg-brand-secondary">
              <div className="container flex flex-col gap-10 py-14 lg:flex-row lg:items-center">
                <div className="flex-1 space-y-4">
                  <p className="text-[11px] uppercase tracking-[0.5em] text-brand-primary/60">Custom Styling</p>
                  <h2 className="text-3xl font-semibold text-brand-primary">Book a complimentary styling session</h2>
                  <p className="text-sm text-brand-primary/70">
                    Unsure what to pick? Our stylists will curate looks tailored to your wardrobe and occasion with zero obligation to purchase.
                  </p>
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <button className="rounded-full bg-brand-primary px-7 py-2.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-white transition hover:bg-brand-charcoal">
                      Book Now
                    </button>
                    <button className="rounded-full border border-brand-primary px-7 py-2.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-brand-primary transition hover:bg-brand-primary hover:text-white">
                      Learn More
                    </button>
                  </div>
                </div>
                <div className="flex-1 overflow-hidden border border-white/50">
                  <img src="https://palmonas.com/cdn/shop/files/Styling_Session_Banner.jpg?v=1729494729&width=1200" alt="Book Styling Session" loading="lazy" className="h-full w-full object-cover" />
                </div>
              </div>
            </section>

            <section className="container py-14">
              <div className="mb-10 text-center">
                <p className="text-[11px] uppercase tracking-[0.6em] text-brand-primary/60">Stories & Guides</p>
                <h2 className="font-display text-[28px] md:text-[32px] font-semibold text-brand-primary">From the PALMONAS journal</h2>
              </div>
              <div className="hidden gap-5 lg:grid lg:grid-cols-3">
                {stories.map((story) => (
                  <article key={story.title} className="group overflow-hidden border border-brand-secondary bg-white">
                    <img src={story.image} alt={story.title} loading="lazy" className="h-60 w-full object-cover transition duration-500 group-hover:scale-105" />
                    <div className="space-y-3 p-6">
                      <h3 className="text-lg font-semibold text-brand-primary">{story.title}</h3>
                      <p className="text-sm text-brand-primary/70">{story.description}</p>
                      <a href="#" className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.4em] text-brand-primary transition hover:translate-x-1">
                        Read More <span aria-hidden>→</span>
                      </a>
                    </div>
                  </article>
                ))}
              </div>
              <div className="lg:hidden">
                <Swiper modules={[Pagination]} pagination={{ clickable: true }} spaceBetween={16} slidesPerView={1.15} className="!pb-8">
                  {stories.map((story) => (
                    <SwiperSlide key={story.title}>
                      <article className="group overflow-hidden border border-brand-secondary bg-white">
                        <img src={story.image} alt={story.title} loading="lazy" className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
                        <div className="space-y-3 p-4">
                          <h3 className="text-base font-semibold text-brand-primary">{story.title}</h3>
                          <p className="text-sm text-brand-primary/70">{story.description}</p>
                          <a href="#" className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.4em] text-brand-primary transition hover:translate-x-1">
                            Read More <span aria-hidden>→</span>
                          </a>
                        </div>
                      </article>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </section>

            <section className="bg-brand-cream">
              <div className="container py-14">
                <div className="mb-10 text-center">
                  <p className="text-[11px] uppercase tracking-[0.6em] text-brand-primary/60">#PalmonasMuse</p>
                  <h2 className="font-display text-[28px] md:text-[32px] font-semibold text-brand-primary">Join the community</h2>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {socialPosts.map((post) => (
                    <article key={post.caption} className="overflow-hidden border border-brand-secondary bg-white">
                      <img src={post.image} alt={post.caption} loading="lazy" className="h-72 w-full object-cover" />
                      <p className="px-5 py-4 text-xs text-brand-primary/70">{post.caption}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <footer className="border-t border-brand-secondary bg-brand-primary text-white">
        <div className="container grid gap-10 py-14 lg:grid-cols-4">
          <div className="space-y-4">
            <p className="text-[11px] uppercase tracking-[0.6em] text-brand-secondary/80">Palmonas</p>
            <p className="text-sm text-brand-secondary/80">
              Demi-fine jewellery designed in India, crafted for the modern muse. Waterproof, hypoallergenic, and made to move with you every day.
            </p>
            <div className="flex gap-3 text-xl">
              <a href="#" className="transition hover:text-brand-accent"></a>
              <a href="#" className="transition hover:text-brand-accent"></a>
              <a href="#" className="transition hover:text-brand-accent"></a>
            </div>
          </div>
          {footerLinks.map((group) => (
            <div key={group.heading} className="space-y-4">
              <h4 className="text-sm font-semibold uppercase tracking-[0.4em] text-brand-secondary">{group.heading}</h4>
              <ul className="space-y-2 text-sm text-brand-secondary/80">
                {group.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="transition hover:text-white">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 py-6 text-center text-[11px] uppercase tracking-[0.45em] text-brand-secondary/70">
          © {new Date().getFullYear()} Palmonas. All Rights Reserved.
        </div>
      </footer>

      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="hidden flex-1 bg-black/30 md:block" onClick={() => setIsCartOpen(false)} />
          <div className="relative h-full w-full max-w-sm bg-white shadow-2xl md:w-[420px]">
            <div className="flex items-center justify-between border-b border-brand-secondary px-6 py-5">
              <h2 className="text-lg font-semibold uppercase tracking-[0.35em] text-brand-primary">Shopping Cart</h2>
              <button
                className="flex h-8 w-8 items-center justify-center rounded-full border border-brand-primary/20 text-brand-primary transition hover:bg-brand-primary hover:text-white"
                aria-label="Close cart"
                onClick={() => setIsCartOpen(false)}
              >
                ×
              </button>
            </div>
            <div className="grid grid-cols-4 border-b border-brand-secondary text-center text-brand-primary">
              {[
                { icon: '⚡', label: 'Quick' },
                { icon: '♡', label: 'Wishlist' },
                { icon: '👁️', label: 'Viewed' },
                { icon: '🛍️', label: 'Bag', active: true },
              ].map(({ icon, active }, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col items-center justify-center border-r border-brand-secondary py-4 text-sm ${
                    active ? 'border-b-4 border-b-black font-semibold text-brand-primary' : 'text-brand-primary/40'
                  } ${idx === 3 ? 'border-r-0' : ''}`}
                >
                  <span>{icon}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-1 flex-col gap-6 px-6 py-8 text-center text-sm text-brand-primary/70">
              <p>Your cart is empty.</p>
              <button
                className="mx-auto w-full max-w-[220px] border border-black px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-black transition hover:bg-black hover:text-white"
                onClick={() => setIsCartOpen(false)}
              >
                Return to Shop
              </button>
            </div>
            <div className="space-y-4 border-t border-brand-secondary px-6 py-5 text-sm text-brand-primary">
              <div className="flex items-center justify-between uppercase tracking-[0.35em]">
                <span>Subtotal:</span>
                <span>₹ 0.00</span>
              </div>
              <div className="flex items-center justify-center gap-3 rounded-full bg-[#FFE9EF] px-4 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-brand-primary">
                <span>Paytm</span>
                <span>UPI</span>
              </div>
              <button className="w-full bg-black px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-white transition hover:bg-brand-charcoal">
                Proceed to Secure Checkout
              </button>
            </div>
          </div>
        </div>
      )}
      <AppDownloadBanner />
    </div>
  )
}

export default App
