import girl from '../assets/images/girl.jpg'
function Promotion(){
    return(
        <div>
            <img src={girl} height={690} width={700}/>
            <div className='right-side'>
                <h2>Lorem ipsum dolor </h2>
                <p>Lorem ipsum dolor sit amet consectetur<br></br> adipisicing elit. Ad sint provident sunt amet nulla quod molestias!</p>
                <button >
                    Contact us
                </button>
            </div>
        </div>
    );
}

export default Promotion