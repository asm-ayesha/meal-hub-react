import React, { use, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import Food from './Food';
import './Food';
import Cart from '../Cart/Cart';

const FoodSection = ({ foodDataFetch }) => {

    const data = use(foodDataFetch)
    const foods = data.meals;
    const [cart, setCart] =useState([])
    const addToCart = (foodData) =>{
        setCart([...cart,foodData])
    }


    const handleOrder =() =>{
        setCart([])
        toast("Order completed")
    }

    return (
        <div className='food-parent'>
            <div className='food-container'>
                {
                    foods.map(food => 
                    (<Food addToCart={addToCart} key={food.idMeal} food={food}></Food>))
                }
            </div>
            <div className='food-right'>
                <h1>Cart</h1>
                <Cart cart={cart}></Cart>
                <button onClick={handleOrder}>Order</button>
            </div>
            <ToastContainer></ToastContainer>
        </div>


    );
};

export default FoodSection;