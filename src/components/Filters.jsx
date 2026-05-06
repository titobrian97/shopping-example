import './Filters.css'
import { useId, useContext } from 'react'
import { FiltersContext } from '../context/filtersContext.jsx'

export function Filters() {

    const { idRange } = useId()
    const { idCat } = useId()
    const { setCategory, setPrice, price } = useContext(FiltersContext)

    const HandleRange = (e) => {

        const Newrange = e.target.value
        setPrice(Newrange)
    }

    const HandleCategory = (e) => {

        const newCategory = e.target.value
        setCategory(newCategory)
    }

    return (
        <section className='filters'>
            <div className="range">
                <label htmlFor={idRange}>Precio Minimo</label>
                <input type="range" id={idRange} min={0} max={1000} value={price} onChange={HandleRange} />
                <label htmlFor={idRange}>${price}</label>
            </div>
            <div>
                <label htmlFor={idCat}>Categoria</label>
                <select id={idCat} onChange={HandleCategory}>
                    <option value="all">Todas</option>
                    <option value="beauty">Belleza</option>
                    <option value="fragrances">Perfumes</option>
                    <option value="furniture">Muebles</option>
                    <option value="groceries">Comida</option>
                </select>
            </div>
        </section>
    )
}