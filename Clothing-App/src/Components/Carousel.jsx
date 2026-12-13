import shoes1 from '../assets/images/shoes1.jpg'
import shoes2 from '../assets/images/shoes2.jpg'
import shoes3 from '../assets/images/shoes3.jpg'
import shoes4 from '../assets/images/shoes4.jpg'
import shoes5 from '../assets/images/shoes5.jpg'
import shoes6 from '../assets/images/shoes6.jpg'
import shoes7 from '../assets/images/shoes7.jpg'
import shoes8 from '../assets/images/shoes8.jpg'
import shoes9 from '../assets/images/shoes9.jpg'
import shoes10 from '../assets/images/shoes10.jpg'
import shoes11 from '../assets/images/shoes11.jpg'
import shoes12 from '../assets/images/shoes12.jpg'
function Carousel(){
    return(
        <>
         <h2 className="new-arrivals">New Arrivals</h2>
        <div className="carousel">
            <div className="card">
                <img src={shoes1}/>
                <h3>Lorem ipsum</h3>
            </div>
            <div className="card">
                <img src={shoes2}/>
                <h3>Lorem ipsum</h3>
            </div>
            <div className="card">
                <img src={shoes3} />
                <h3>Lorem ipsum</h3>
            </div>
            <div className="card">
                <img src={shoes4} />
                <h3>Lorem ipsum</h3>
            </div>
            <div className="card">
                <img src={shoes5} />
                <h3>Lorem ipsum</h3>
            </div>
            <div className="card">
                <img src={shoes6} />
                <h3>Lorem ipsum</h3>
            </div>
            <div className="card">
                <img src={shoes7} />
                <h3>Lorem ipsum</h3>
            </div>
            <div className="card">
                <img src={shoes8} />
                <h3>Lorem ipsum</h3>
            </div>
             <div className="card">
                <img src={shoes9} />
                <h3>Lorem ipsum</h3>
            </div>
             <div className="card">
                <img src={shoes10} />
                <h3>Lorem ipsum</h3>
            </div>
             <div className="card">
                <img src={shoes11}/>
                <h3>Lorem ipsum</h3>
            </div>
             <div className="card">
                <img src={shoes12} />
                <h3>Lorem ipsum</h3>
            </div>
        </div>
        </>
    );
}


export default Carousel