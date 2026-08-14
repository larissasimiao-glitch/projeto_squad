import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { products, type Product } from '../data/products'

export type CartItem = Pick<Product, 'id' | 'name' | 'price' | 'image' | 'brand'> & { quantity: number }

interface StoreContextProps {
  productsList: Product[]
  cart: CartItem[]
  favorites: string[]
  compare: string[]
  addToCart: (product: Product, quantity?: number) => void
  removeFromCart: (productId: string) => void
  changeQuantity: (productId: string, delta: number) => void
  toggleFavorite: (productId: string) => void
  toggleCompare: (productId: string) => void
  subtotal: number
}

const StoreContext = createContext<StoreContextProps | undefined>(undefined)

function readStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key)
    return saved ? JSON.parse(saved) as T : fallback
  } catch {
    return fallback
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage('lss-cart', []))
  const [favorites, setFavorites] = useState<string[]>(() => readStorage('lss-favorites', []))
  const [compare, setCompare] = useState<string[]>(() => readStorage('lss-compare', []))

  useEffect(() => {
    localStorage.setItem('lss-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('lss-favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem('lss-compare', JSON.stringify(compare))
  }, [compare])

  const productsList = useMemo(() => products, [])

  const addToCart = (product: Product, quantity = 1) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        )
      }
      return [...current, { id: product.id, name: product.name, price: product.price, image: product.image, brand: product.brand, quantity }]
    })
  }

  const removeFromCart = (productId: string) => {
    setCart((current) => current.filter((item) => item.id !== productId))
  }

  const changeQuantity = (productId: string, delta: number) => {
    setCart((current) =>
      current
        .map((item) => (item.id === productId ? { ...item, quantity: Math.max(0, item.quantity + delta) } : item))
        .filter((item) => item.quantity > 0)
    )
  }

  const toggleFavorite = (productId: string) => {
    setFavorites((current) => current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId])
  }

  const toggleCompare = (productId: string) => {
    setCompare((current) => {
      if (current.includes(productId)) return current.filter((id) => id !== productId)
      if (current.length >= 4) return current
      return [...current, productId]
    })
  }

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const value = useMemo<StoreContextProps>(() => ({
    productsList,
    cart,
    favorites,
    compare,
    addToCart,
    removeFromCart,
    changeQuantity,
    toggleFavorite,
    toggleCompare,
    subtotal
  }), [productsList, cart, favorites, compare, subtotal])

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used within StoreProvider')
  return context
}
