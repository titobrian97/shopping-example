import { useState, createContext } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const FiltersContext = createContext()

export function FiltersProvider({ children }) {
    const [category, setCategory] = useState('all')
    const [price, setPrice] = useState(0)

    return (

        <FiltersContext.Provider value={
            {
                category,
                price,
                setCategory,
                setPrice
            }

        }> {children}</FiltersContext.Provider>
    )
}