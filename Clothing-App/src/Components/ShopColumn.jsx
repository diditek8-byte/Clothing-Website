import menShop from '../assets/images/shopMen.jpg'
import colorfulShoes from '../assets/images/colorfulshoes.jpg'
import womenShop from '../assets/images/shopWomen.jpg'

function ShopColumn() {
    return(
        <div className='column'>
            <div className='men-column'>
              <img src={menShop} width={380} height={500}  />
              <button>Shop Men</button>
            </div>
            <div className='shoe-column'>
              <img src={colorfulShoes} width={380} height={500}  />
              <button>Shop Shoes</button>
            </div>
            <div className='shoe-women'>
              <img src={womenShop} width={380} height={500} />
              <button>Shop Women</button>
            </div>
        </div>
    );
}

export default ShopColumn