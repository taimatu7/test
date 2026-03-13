import { useState } from 'react'
import type { Product, ProductCategory, ProductFormData, ProductFormErrors } from '../types/product'
import ProductList from './ProductList'
import './ProductRegistration.css'

const CATEGORIES: ProductCategory[] = ['食品', '飲料', '日用品', '電子機器', '衣類', 'その他']

const INITIAL_FORM: ProductFormData = {
  code: '',
  name: '',
  price: '',
  category: '',
  stock: '',
  description: '',
}

function validate(form: ProductFormData): ProductFormErrors {
  const errors: ProductFormErrors = {}
  if (!form.code.trim()) {
    errors.code = '商品コードを入力してください'
  }
  if (!form.name.trim()) {
    errors.name = '商品名を入力してください'
  }
  if (!form.price.trim()) {
    errors.price = '価格を入力してください'
  } else if (isNaN(Number(form.price)) || Number(form.price) < 0) {
    errors.price = '価格は0以上の数値を入力してください'
  }
  if (!form.category) {
    errors.category = 'カテゴリを選択してください'
  }
  if (!form.stock.trim()) {
    errors.stock = '在庫数を入力してください'
  } else if (!Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) {
    errors.stock = '在庫数は0以上の整数を入力してください'
  }
  return errors
}

export default function ProductRegistration() {
  const [form, setForm] = useState<ProductFormData>(INITIAL_FORM)
  const [errors, setErrors] = useState<ProductFormErrors>({})
  const [products, setProducts] = useState<Product[]>([])
  const [successMessage, setSuccessMessage] = useState('')

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof ProductFormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    const newProduct: Product = {
      id: crypto.randomUUID(),
      code: form.code.trim(),
      name: form.name.trim(),
      price: Number(form.price),
      category: form.category as ProductCategory,
      stock: Number(form.stock),
      description: form.description.trim(),
      createdAt: new Date(),
    }

    setProducts((prev) => [newProduct, ...prev])
    setForm(INITIAL_FORM)
    setErrors({})
    setSuccessMessage(`「${newProduct.name}」を登録しました`)
    setTimeout(() => setSuccessMessage(''), 3000)
  }

  function handleDelete(id: string) {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <div className="product-registration">
      <section className="form-section">
        <h2 className="section-title">商品登録</h2>

        {successMessage && (
          <div className="success-message" role="alert">
            {successMessage}
          </div>
        )}

        <form className="product-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="code" className="form-label required">
                商品コード
              </label>
              <input
                id="code"
                name="code"
                type="text"
                className={`form-input ${errors.code ? 'input-error' : ''}`}
                value={form.code}
                onChange={handleChange}
                placeholder="例: P001"
                maxLength={20}
              />
              {errors.code && <span className="error-text">{errors.code}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="name" className="form-label required">
                商品名
              </label>
              <input
                id="name"
                name="name"
                type="text"
                className={`form-input ${errors.name ? 'input-error' : ''}`}
                value={form.name}
                onChange={handleChange}
                placeholder="例: コーラ 500ml"
                maxLength={100}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="price" className="form-label required">
                価格（円）
              </label>
              <input
                id="price"
                name="price"
                type="number"
                className={`form-input ${errors.price ? 'input-error' : ''}`}
                value={form.price}
                onChange={handleChange}
                placeholder="例: 150"
                min="0"
                step="1"
              />
              {errors.price && <span className="error-text">{errors.price}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="category" className="form-label required">
                カテゴリ
              </label>
              <select
                id="category"
                name="category"
                className={`form-select ${errors.category ? 'input-error' : ''}`}
                value={form.category}
                onChange={handleChange}
              >
                <option value="">選択してください</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {errors.category && <span className="error-text">{errors.category}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="stock" className="form-label required">
                在庫数
              </label>
              <input
                id="stock"
                name="stock"
                type="number"
                className={`form-input ${errors.stock ? 'input-error' : ''}`}
                value={form.stock}
                onChange={handleChange}
                placeholder="例: 100"
                min="0"
                step="1"
              />
              {errors.stock && <span className="error-text">{errors.stock}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="description" className="form-label">
                説明（任意）
              </label>
              <textarea
                id="description"
                name="description"
                className="form-textarea"
                value={form.description}
                onChange={handleChange}
                placeholder="商品の説明を入力してください"
                rows={2}
                maxLength={200}
              />
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">
              登録する
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setForm(INITIAL_FORM)
                setErrors({})
              }}
            >
              クリア
            </button>
          </div>
        </form>
      </section>

      <section className="list-section">
        <h2 className="section-title">
          登録済み商品
          <span className="product-count">{products.length}件</span>
        </h2>
        <ProductList products={products} onDelete={handleDelete} />
      </section>
    </div>
  )
}
