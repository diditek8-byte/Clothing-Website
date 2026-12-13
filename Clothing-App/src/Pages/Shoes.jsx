import React from 'react';
import shoe1 from '../assets/images/shoe1.jpg'
import shoe2 from '../assets/images/shoe2.jpg'
import shoe5 from '../assets/images/shoe5.jpg'
import shoe4 from '../assets/images/shoe4.jpg'
import Navbar from '../Components/Navbar.jsx'
import ShopImg from '../Components/ShopImg.jsx'
function Shoes(){

    return(
    <>
    <div>
        <Navbar />
    </div>
    <div className='shoes'>
      <h1>Shop Shoes</h1>
      <div className='shoes-column2'>
        <ShopImg firstImg={shoe1} product1="Lorem ipsum dolor sit amet" price1="$100" secondImg={shoe2} product2="Lorem ipsum dolor sit amet" price2="$100" thirdImg={shoe5} product3="Lorem ipsum dolor sit amet" price3="$100" fourthImg={shoe4} product4="Lorem ipsum dolor sit amet" price4="$100" />
        <ShopImg firstImg={shoe1} product1="Lorem ipsum dolor sit amet" price1="$100" secondImg={shoe2} product2="Lorem ipsum dolor sit amet" price2="$100" thirdImg={shoe5} product3="Lorem ipsum dolor sit amet" price3="$100" fourthImg={shoe4} product4="Lorem ipsum dolor sit amet" price4="$100" />
      </div>
    </div>
    </>
    );
}

export default Shoes