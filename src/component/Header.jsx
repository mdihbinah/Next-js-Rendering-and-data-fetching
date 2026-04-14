import React from 'react';

const Header = async() => {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts')
    const x = await res.json()

    console.log('Header component ', x);
    return (
        <div>
            <h2 className='text-3xl'>My Header</h2>
        </div>
    );
};

export default Header;