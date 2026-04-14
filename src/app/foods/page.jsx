import FooodCards from '@/component/FooodCards';
import React from 'react';

const FoodPage = async() => {
    const res = await fetch('https://phi-lab-server.vercel.app/api/v1/lab/foods')
    const data = await res.json()
    const foods = data.data
    console.log(foods);
    return (
        <div>
            <h1>Foods:{foods.length}</h1>
            <div className="grid grid-cols-3 gap-4">
                {
                    foods.map((food, index) => <FooodCards key={index} food={food}></FooodCards>)
                }
            </div>
        </div>
    );
};

export default FoodPage;