import menShop from '../assets/images/shopMen.jpg'
import colorfulShoes from '../assets/images/colorfulshoes.jpg'
import womenShop from '../assets/images/shopWomen.jpg'
import { Link } from 'react-router-dom'

function ShopColumn() {
    return(
        <div className='column'>
            <div className='men-column'>
              <img src={menShop} width={380} height={500}  />
              <Link to="/men"><button>Shop Men</button></Link>
            </div>
            <div className='shoe-column'>
              <img src={colorfulShoes} width={380} height={500}  />
               <Link to="/shoes"><button>Shop Shoes</button></Link>
            </div>
            <div className='shoe-women'>
              <img src={womenShop} width={380} height={500} />
               <Link to="/women"><button>Shop Women</button></Link>
            </div>
        </div>
    );
}

export default ShopColumn