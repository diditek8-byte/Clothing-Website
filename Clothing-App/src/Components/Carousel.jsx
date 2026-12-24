import new_collection from '../assets/images/new_collection.js'
import Item from './Item.jsx'
function Carousel(){
    return(
        <>
         <h2 className="new-arrivals">New Arrivals</h2>
        <div className="carousel">
                {new_collection.map((item,i)=> {
                    return <Item key={i} id={item.id} title={item.title} image={item.image} price={item.price} />
                })}
            
        </div>
        </>
    );
}


export default Carousel