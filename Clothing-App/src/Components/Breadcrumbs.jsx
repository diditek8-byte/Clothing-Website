import {Link} from 'react-router-dom'
function Breadcrumbs(props){
    const {product} = props;
    return(
        <div className='breadcrumb'>
          <Link to="/"><span className='breadcrumb-home'>Home</span></Link>►<Link to="/shop"><span className='breadcrumb-home'>{product.category}</span></Link>►{product.title}
        </div>
    )
}

export default Breadcrumbs