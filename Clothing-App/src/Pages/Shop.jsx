import Navbar from '../Components/Navbar.jsx'
import Footer from '../Components/Footer.jsx'
import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext.jsx'
import Item from '../Components/Item.jsx'

function Shop(){
   const { all_products } = useContext(ShopContext);
    return(
     <>
    <div>
      <Navbar />
    </div>
    <h1 className='shop-all-title'>Shop All</h1>
    <div className="shop-column">
        {all_products.map((item, i)=> {
           return <Item key={i} id={item.id}  title={item.title} image={item.image} price={item.price} />
        })}
      <div className='shop-footer'>
      <Footer />
      </div>
    </div>
    </>
    );
}

export default Shop