import './Products.css'
import { AddToCartIcon, RemoveFromCartIcon } from './Icons'
import { useCart } from '../hooks/useCart.js'

export function Products({ products }) {

    const { cart, addToCart, removeFromCart, decreaseQuantity } = useCart()

    const checkProductInCart = (product) => {
        return cart.some(item => item.id === product.id)
    }
    return (
        <div className="products">
            <ul>{
                products.map(product => {
                    const isInCart = checkProductInCart(product)
                    return (
                        <li key={product.id}>
                            <div>
                                <img src={product.thumbnail} />
                            </div>
                            <div>
                                <span>${product.price}</span><br></br>
                                <span>{product.category}</span><br></br>
                                <span>{product.title}</span><br></br>
                            </div>
                            <div className='product-button'>
                                {isInCart && <footer>
                                    <small>Qty</small>
                                    <button title='Aumentar Cantidad' className='increase' onClick={() => addToCart(product)}>
                                        +
                                    </button>
                                    <button title='Disminuir Cantidad' className='decrease' onClick={() => decreaseQuantity(product)}>
                                        -
                                    </button>
                                </footer>}
                                <button title='Eliminar del carrito' className={isInCart ? 'decrease' : ""} onClick={isInCart ? () => removeFromCart(product) : () => addToCart(product)}>
                                    {isInCart ? <RemoveFromCartIcon />
                                        : <AddToCartIcon />}
                                </button>
                            </div>

                        </li>
                    )
                })
            }
            </ul>
        </div >
    )
}