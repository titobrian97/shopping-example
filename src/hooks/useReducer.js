

import { useReducer } from "react"

export const initialState = JSON.parse(window.localStorage.getItem('cart')) || []

export const CartReducer = (state, action) => {

    switch (action.type) {
        case 'addToCart': {

            const prodIndex = state.findIndex(item => item.id === action.payload.id)
            if (prodIndex != -1) {
                const newCart = structuredClone(state)
                newCart[prodIndex].quantity += 1
                window.localStorage.setItem('cart', JSON.stringify(newCart))
                return (newCart)
            }
            else {
                const newState =
                    [...state, {
                        ...action.payload, quantity: 1
                    }]
                window.localStorage.setItem('cart', JSON.stringify(newState))
                return newState
            }
        }
        case 'clearCart': {

            window.localStorage.removeItem('cart')
            return []

        }
        case 'removeFromCart': {

            const newState = state.filter(item => item.id != action.payload.id)
            window.localStorage.setItem('cart', JSON.stringify(newState))
            return newState

        }

        case 'decreaseQuantity': {

            const ind = state.findIndex(item => item.id === action.payload.id)
            const newCart = structuredClone(state)

            if (ind === -1)
                return

            if (newCart[ind].quantity > 1) {
                newCart[ind].quantity -= 1
            }
            else {
                newCart.splice(ind, 1)
            }

            window.localStorage.setItem('cart', JSON.stringify(newCart))
            return (newCart)
        }
    }
    return state
}

export function useCartReducer() {
    const [state, dispatch] = useReducer(CartReducer, initialState)

    const addToCart = product => dispatch({ type: 'addToCart', payload: product })
    const clearCart = () => dispatch({ type: 'clearCart' })
    const removeFromCart = product => dispatch({ type: 'removeFromCart', payload: product })
    const decreaseQuantity = product => dispatch({ type: 'decreaseQuantity', payload: product })

    return { state, addToCart, clearCart, removeFromCart, decreaseQuantity }
}