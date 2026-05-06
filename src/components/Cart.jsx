import './Cart.css'
import { CartIcon, ClearCartIcon, RemoveFromCartIcon } from './Icons'
import { useState } from 'react'
import { useCart } from '../hooks/useCart'
import { useRef, useEffect } from 'react'


export function Cart() {

    const [cartOpen, setCartOpen] = useState(false)
    const { cart, addToCart, clearCart, removeFromCart, decreaseQuantity } = useCart()
    const cartRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (cartRef.current && !cartRef.current.contains(event.target)) {
                setCartOpen(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    const HandleCart = () => {
        setCartOpen(prevState => (!prevState))
    }

    const Empty = () => {

        return cart.length === 0

    }

    return (
        <section className='cart-section'>
            <button onClick={HandleCart}>
                <CartIcon></CartIcon>
            </button>
            <aside ref={cartRef} className={`cart ${cartOpen ? 'open' : ''}`}>
                <h1>Cart</h1>
                <ul>{cart.map(product => {
                    return (
                        < li key={product.id} >
                            <button title='Eliminar producto' className='remove' onClick={() => removeFromCart(product)}>
                                X
                            </button>
                            <div>
                                <img src={product.thumbnail} />
                            </div>
                            <div className='body-list'>
                                <span>{product.title}</span>
                                <span>Category: {product.category}</span>
                                <span>${product.price}</span>
                            </div>
                            <div>
                                <footer>
                                    <small>Qty : {product.quantity}</small>
                                    <button title='Aumentar Cantidad' className='increase' onClick={() => addToCart(product)}>
                                        +
                                    </button>
                                    <button title='Disminuir Cantidad' className='decrease' onClick={() => decreaseQuantity(product)}>
                                        -
                                    </button>
                                </footer>
                            </div>
                        </li>)
                })
                }
                </ul>
                {Empty() ? <small>No tiene productos en el carrito</small> : <button title="Borrar el carrito" onClick={() => clearCart()}><ClearCartIcon /></button>}
            </aside>
        </section >
    )
}