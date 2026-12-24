import girl from '../assets/images/girl.jpg'
import guy from '../assets/images/guy.jpg'
import { Link } from 'react-router-dom'

function Promotion(){
    return(
        <div className='promotion'>
            <div className="image-switch">
              <img src={girl} height={730} width={710} />
              <img src={guy} height={730} width={710} />
            </div> 
            <div className='right-side'>
                <h2>Lorem ipsum dolor </h2>
                <p>Lorem ipsum dolor sit amet consectetur<br></br> adipisicing elit. Ad sint provident sunt amet nulla quod molestias!</p>
                <Link to="/contact">
                  <button >
                    Contact us
                  </button>
                </Link>
            </div>
        </div>
    );
}

export default Promotion