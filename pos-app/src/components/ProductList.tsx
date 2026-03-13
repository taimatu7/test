import type { Product } from '../types/product'
import './ProductList.css'

interface ProductListProps {
  products: Product[]
  onDelete: (id: string) => void
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(price)
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export default function ProductList({ products, onDelete }: ProductListProps) {
  if (products.length === 0) {
    return <p className="empty-message">登録済みの商品はありません</p>
  }

  return (
    <div className="product-table-wrapper">
      <table className="product-table">
        <thead>
          <tr>
            <th>商品コード</th>
            <th>商品名</th>
            <th>価格</th>
            <th>カテゴリ</th>
            <th>在庫数</th>
            <th>登録日時</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td className="code-cell">{product.code}</td>
              <td>
                <div className="product-name">{product.name}</div>
                {product.description && (
                  <div className="product-description">{product.description}</div>
                )}
              </td>
              <td className="price-cell">{formatPrice(product.price)}</td>
              <td>
                <span className="category-badge">{product.category}</span>
              </td>
              <td className="stock-cell">{product.stock}</td>
              <td className="date-cell">{formatDate(product.createdAt)}</td>
              <td>
                <button
                  className="btn-delete"
                  onClick={() => onDelete(product.id)}
                  aria-label={`${product.name}を削除`}
                >
                  削除
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
