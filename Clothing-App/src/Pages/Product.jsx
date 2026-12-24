import React, { useContext } from 'react';
import { ShopContext } from '../Context/ShopContext';
import { useParams } from 'react-router-dom'
import ProductDisplay from '../Components/ProductDisplay.jsx'
import Breadcrumbs from '../Components/Breadcrumbs.jsx'

function Product(){
    const {all_products} = useContext(ShopContext);
    const {new_collection} = useContext(ShopContext);
    const {productId} = useParams();
    const product = all_products.find((e) => e.id === Number(productId)) || new_collection.find((e)=> e.id === Number(productId))

    return(
        <div>
            <div className='navigation'>
            <Breadcrumbs product={product} />
            </div> 
            <ProductDisplay product={product} />
        </div>
    )
}

export default Product