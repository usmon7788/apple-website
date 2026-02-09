export type Product = {
  id: string
  name: string
  color: string
  category: 'iPhone' | 'Mac' | 'iPad' | 'Watch' | 'Audio'
  price: number
  oldPrice?: number
  discountPercent?: number
  image: string
  fallbackImage?: string
}

const variants = [
  { suffix: '128GB', extra: 0, color: 'Black' },
  { suffix: '256GB', extra: 100, color: 'White' },
  { suffix: '512GB', extra: 220, color: 'Silver' },
  { suffix: '1TB', extra: 380, color: 'Blue' },
  { suffix: 'Ultra Edition', extra: 520, color: 'Natural Titanium' },
]

const baseProducts: Array<{
  model: string
  category: Product['category']
  basePrice: number
  imageKey: string
  discountPercent?: number
}> = [
  { model: 'iPhone 16 Pro', category: 'iPhone', basePrice: 1099, imageKey: 'iphone-pro', discountPercent: 15 },
  { model: 'iPhone 16', category: 'iPhone', basePrice: 899, imageKey: 'iphone', discountPercent: 12 },
  { model: 'iPhone 15 Pro Max', category: 'iPhone', basePrice: 1199, imageKey: 'iphone-max', discountPercent: 18 },
  { model: 'iPhone SE', category: 'iPhone', basePrice: 499, imageKey: 'iphone-se', discountPercent: 10 },
  { model: 'MacBook Air M3', category: 'Mac', basePrice: 1099, imageKey: 'macbook-air', discountPercent: 8 },
  { model: 'MacBook Pro 14 M4', category: 'Mac', basePrice: 1999, imageKey: 'macbook-pro', discountPercent: 7 },
  { model: 'iPad Pro M4', category: 'iPad', basePrice: 999, imageKey: 'ipad-pro', discountPercent: 9 },
  { model: 'iPad Air', category: 'iPad', basePrice: 699, imageKey: 'ipad-air', discountPercent: 6 },
  { model: 'Apple Watch Series 10', category: 'Watch', basePrice: 499, imageKey: 'apple-watch', discountPercent: 11 },
  { model: 'AirPods Pro 2', category: 'Audio', basePrice: 249, imageKey: 'airpods', discountPercent: 13 },
]

const imageFor = (imageKey: string, index: number) =>
  `https://source.unsplash.com/1200x1400/?apple,${imageKey},${index + 1}`

const fallbackFor = (name: string, color: string) =>
  `https://placehold.co/1200x1400/111111/F5F5F5?text=${encodeURIComponent(`${name} ${color}`)}`

export const appleProducts: Product[] = baseProducts.flatMap((base) =>
  variants.map((variant, index) => {
    const name = `${base.model} ${variant.suffix}`
    const id = `${base.model.toLowerCase().replace(/\s+/g, '-')}-${variant.suffix.toLowerCase().replace(/\s+/g, '-')}`
    const original = base.basePrice + variant.extra
    const discount = base.discountPercent ?? 0
    const finalPrice = Math.round(original * (1 - discount / 100))

    return {
      id,
      name,
      color: variant.color,
      category: base.category,
      price: finalPrice,
      oldPrice: original,
      discountPercent: discount,
      image: imageFor(base.imageKey, index),
      fallbackImage: fallbackFor(base.model, variant.color),
    }
  }),
)

export const featuredProducts = appleProducts.slice(0, 8)
