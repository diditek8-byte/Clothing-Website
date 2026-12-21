import duo from '../assets/images/duo.jpg'
import { Link } from 'react-router-dom'

function ShopNow() {
    return(
        <div className='shop-now-column'>
          <div className='left-side'>
            <img src={duo} height={750} width={670} />
          </div>
          <div className='right-side2'>
            <h2>Lorem</h2>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.Temporibus <br></br>necessitatibus laborum tenetur nulla similique optio.<br></br> Vel, distinctio reiciendis! Esse unde, ducimus expedita nesciunt quidem <br></br>veritatis cum deleniti voluptatibus itaque rerum?
            <br></br>Expedita quibusdam nulla non? 
            Amet </p>
            <Link to="/shop"><button>Shop Now</button></Link>
          </div>
        </div>
    );
}

export default ShopNow