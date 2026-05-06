import { useContext } from "react"
import { FiltersContext } from '../context/filtersContext.jsx'

export function useFilters() {

    const { price, category } = useContext(FiltersContext)

    const filteredProducts = (productToFiltered) => {
        return productToFiltered.filter(product => {
            return (
                product.price >= price && (category === 'all' || product.category === category)
            )
        })
    }

    return { filteredProducts }


}