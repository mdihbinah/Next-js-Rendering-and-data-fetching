import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const FooodCards = ({food}) => {
    const {dish_name, image_link, price, category, id} = food
    return (
        <div>
            <div className="card bg-base-100      shadow-sm">
  <figure>
    <Image src={image_link} alt={dish_name} width='200' height='200' ></Image>
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      Card Title
      <div className="badge badge-secondary">{category}</div>
    </h2>
    <p className='badge badge-warning'>Price: ${price}</p>
    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
    <div className="card-actions justify-end">
      <button className="btn btn-accent">Add to Cart</button>
      <Link href={`/foods/${id}`}><button className="btn btn-active">Show Details</button></Link>
    </div>
  </div>
</div>
        </div>
    );
};

export default FooodCards;