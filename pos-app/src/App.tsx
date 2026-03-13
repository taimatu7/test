import ProductRegistration from './components/ProductRegistration'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>POSシステム</h1>
      </header>
      <main className="app-main">
        <ProductRegistration />
      </main>
    </div>
  )
}

export default App
