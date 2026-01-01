function tidyPrice(value) {
  if (typeof value === 'number') return `₹ ${value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  if (typeof value === 'string') return value
  return '₹ 0.00'
}

function numericValue(value) {
  if (typeof value === 'number') return value
  if (typeof value === 'string') {
    const cleaned = value.replace(/[^0-9.]/g, '')
    const parsed = Number.parseFloat(cleaned)
    return Number.isNaN(parsed) ? null : parsed
  }
  return null
}

export default function ProductCard({ product, onSelect }) {
  const currentPrice = numericValue(product.price)
  const originalPrice = numericValue(product.original)
  const computedDiscount =
    currentPrice && originalPrice && originalPrice > currentPrice
      ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
      : null

  return (
    <article className="group flex h-full flex-col rounded-none bg-white p-3 text-center shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition hover:-translate-y-1 hover:shadow-[0_8px_18px_rgba(0,0,0,0.12)]">
      <div className="relative">
        {(product.ribbon || product.discount) && (
          <span className="absolute left-1/2 top-0 -translate-x-1/2 rounded-full bg-[#EAD8B1] px-3.5 py-1 text-[12px] font-semibold uppercase tracking-[0.22em] text-brand-primary">
            {product.ribbon || product.discount}
          </span>
        )}
        <div className="relative mt-7 overflow-hidden rounded-[12px]">
          <div className="aspect-square w-full overflow-hidden bg-[#f6efe5]">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="mt-2 flex justify-center">
          <button
            type="button"
            onClick={() => onSelect?.(product)}
            className="flex h-10 min-w-[70%] items-center justify-center rounded-full border border-brand-primary/15 bg-white px-6 text-[14px] font-semibold uppercase tracking-[0.18em] text-brand-primary transition hover:border-brand-primary hover:bg-brand-primary hover:text-white"
          >
            Add to Bag
          </button>
        </div>
      </div>
      <div className="mt-3 flex grow flex-col gap-2">
        <button
          type="button"
          onClick={() => onSelect?.(product)}
          className="line-clamp-2 text-[14px] font-medium text-brand-primary transition hover:text-brand-primary/70"
        >
          {product.name}
        </button>
        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-brand-primary">
          <span className="text-[15px] font-semibold">{tidyPrice(product.price)}</span>
          {product.original && (
            <span className="text-[12px] text-brand-primary/40 line-through">{tidyPrice(product.original)}</span>
          )}
          {computedDiscount !== null && (
            <span className="text-[12px] font-semibold text-[#0b8a00]">(-{computedDiscount}%)</span>
          )}
        </div>
        {product.detail?.reviews && (
          <div className="flex items-center justify-center gap-2 text-[12px] text-[#d4a017]">
            <span>★★★★★</span>
            <span className="text-brand-primary/40">({product.detail.reviews})</span>
          </div>
        )}
        <div className="flex flex-col items-center gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#9A8F7A]">9kt Solid Gold</p>
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#d9c4a6]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#f3dcbf]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#f6e7ce]" />
          </div>
        </div>
      </div>
    </article>
  )
}
