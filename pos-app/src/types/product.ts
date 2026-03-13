export type ProductCategory =
  | '食品'
  | '飲料'
  | '日用品'
  | '電子機器'
  | '衣類'
  | 'その他'

export interface Product {
  id: string
  code: string
  name: string
  price: number
  category: ProductCategory
  stock: number
  description: string
  createdAt: Date
}

export interface ProductFormData {
  code: string
  name: string
  price: string
  category: ProductCategory | ''
  stock: string
  description: string
}

export interface ProductFormErrors {
  code?: string
  name?: string
  price?: string
  category?: string
  stock?: string
}
