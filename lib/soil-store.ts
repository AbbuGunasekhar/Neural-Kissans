import useSWR from "swr"
import type { SoilData, CartItem } from "./soil-data"

// SWR-based global state hooks for sharing data between pages

const SOIL_KEY = "soil-data"
const CART_KEY = "cart-items"
const FARM_SIZE_KEY = "farm-size"

export function useSoilData() {
  const { data, mutate } = useSWR<SoilData | null>(SOIL_KEY, null, {
    fallbackData: null,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  })
  return {
    soilData: data ?? null,
    setSoilData: (soil: SoilData | null) => mutate(soil, { revalidate: false }),
  }
}

export function useCart() {
  const { data, mutate } = useSWR<CartItem[]>(CART_KEY, null, {
    fallbackData: [],
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  })

  const items = data ?? []

  const addItem = (item: CartItem) => {
    const existing = items.find((i) => i.id === item.id)
    if (existing) {
      mutate(
        items.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i)),
        { revalidate: false }
      )
    } else {
      mutate([...items, item], { revalidate: false })
    }
  }

  const removeItem = (id: string) => {
    mutate(items.filter((i) => i.id !== id), { revalidate: false })
  }

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) return removeItem(id)
    mutate(
      items.map((i) => (i.id === id ? { ...i, quantity } : i)),
      { revalidate: false }
    )
  }

  const clearCart = () => mutate([], { revalidate: false })

  const total = items.reduce((sum, i) => sum + i.pricePerBag * i.quantity, 0)

  return { items, addItem, removeItem, updateQuantity, clearCart, total }
}

export function useFarmSize() {
  const { data, mutate } = useSWR<number>(FARM_SIZE_KEY, null, {
    fallbackData: 1,
    revalidateOnFocus: false,
    revalidateOnReconnect: false,
  })
  return {
    farmSize: data ?? 1,
    setFarmSize: (size: number) => mutate(size, { revalidate: false }),
  }
}
