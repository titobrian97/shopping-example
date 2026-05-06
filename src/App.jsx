import './App.css'
import { Header } from './components/Header'
import { Products } from './components/Products'
import { Footer } from './components/Footer'
import { products as prods } from './mocks/products.json'
import { useFilters } from './hooks/useFilters'
import { IS_DEVELOPMENT } from './config'
import { CartProvider } from './context/cartContext'

function App() {
  const { filteredProducts } = useFilters()

  const filteredProductsList = filteredProducts(prods)

  return (
    <CartProvider>
      <div className='content'>
        <Header />
        <Products products={filteredProductsList} />
        {IS_DEVELOPMENT && <Footer />}
      </div>
    </CartProvider>
  )
}

export default App
