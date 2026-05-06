import { useContext } from "react";
import { CartContext } from "../context/cartContext.jsx";

export const useCart = () => {

    const context = useContext(CartContext)
    if (context === undefined) { throw new Error('trying to access to Context within a provider') }
    return context
}