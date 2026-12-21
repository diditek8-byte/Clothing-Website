import {Link} from 'react-router-dom'
function Item(props) {
    return(
      <div className='item'>
        <div className='shoes-card'>
          <Link to={`/product/${props.id}`}> <img src={props.image} height={350} width={270} /></Link>
          <div className='item-content'>
            <h4>{props.title}</h4>
            <p>${props.price}</p>
          </div>
        </div>
      </div>
  );
}

export default Item