function ShopImg(props) {
    return(
      <div className='shoes-column'>
        <div className='shoes-card'>
          <img src={props.firstImg} height={350} width={270} />
          <div className='shoe-content'>
          <h4>{props.product1}</h4>
          <p>{props.price1}</p>
          </div>
        </div>

        <div className='shoe-card'>
        <img src={props.secondImg} height={350} width={270} />
        <div className='shoe-content'>
         <h4>{props.product2}</h4>
         <p>{props.price2}</p>
         </div>
        </div>

        <div className='shoe-card'>
        <img src={props.thirdImg} height={350} width={270} />
        <div className='shoe-content'>
         <h4>{props.product3}</h4>
         <p>{props.price3}</p>
         </div>
        </div>

        <div className='shoe-card'>
        <img src={props.fourthImg} height={350} width={270} />
         <div className='shoe-content'>
         <h4>{props.product4}</h4>
         <p>{props.price4}</p>
         </div>
       </div>

      </div>
    );
}

export default ShopImg