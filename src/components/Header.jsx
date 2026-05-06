import { Filters } from "./Filters"
import { useContext } from "react"
import { FiltersContext } from '../context/filtersContext.jsx'
import { Cart } from "./Cart.jsx"
import './Header.css'

export function Header() {

    const { setCategory, setPrice } = useContext(FiltersContext)
    return (
        <header>
            <h1>Shopping Free For All</h1>
            <section className="header-section">
                <Cart />
                <Filters setCategory={setCategory} setPrice={setPrice} />

            </section>
        </header>
    )
}