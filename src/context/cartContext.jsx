import { createContext } from "react";
import { useCartReducer } from "../hooks/useReducer";

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext()

export function CartProvider({ children }) {
    const { state, addToCart, clearCart, removeFromCart, decreaseQuantity } = useCartReducer()


    return (<CartContext.Provider value={{ cart: state, addToCart, clearCart, removeFromCart, decreaseQuantity }}>
        {children}
    </CartContext.Provider>)
}