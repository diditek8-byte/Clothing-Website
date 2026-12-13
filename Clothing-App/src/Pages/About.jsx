import aboutImg from '../assets/images/about-img.jpg'
import Navbar from '../Components/Navbar.jsx'
import Footer from '../Components/Footer.jsx'
function About(){
    return(
        <>
        <div>
          <Navbar />
        </div>
        <div className="about">
          <h1>About us</h1>
          <div className="about-column">
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem minus, perspiciatis nihil dolorum mollitia quibusdam vitae architecto amet maiores, quae aperiam quod molestiae facere animi et cum, a odit! Nesciunt!
            Est optio sunt error necessitatibus? Animi recusandae sit tempore obcaecati iure. Sit omnis facere animi cum aperiam expedita dignissimos possimus quam vitae iure, tempore esse maiores, incidunt exercitationem quas natus.
            Quibusdam laboriosam aut asperiores fugit est quidem neque quo impedit repellat magni iure adipisci repudiandae nobis deleniti, magnam, quas at accusantium quisquam facere nemo. Itaque incidunt ullam nihil? Fugit, debitis.
            Eius expedita facere earum quam similique, sunt animi a corporis minus dolorem laboriosam distinctio nihil perspiciatis. Quas suscipit laboriosam velit, voluptas iste illum unde autem numquam fugit nihil pariatur facilis?
            Perferendis dicta molestias possimus aliquam consequuntur, hic delectus sequi dolore fuga quo voluptate eligendi, impedit maiores modi. Et accusamus fuga fugiat eaque, eos corrupti, deserunt voluptates modi voluptatum asperiores repudiandae.</p>
            <img src={aboutImg} height={400} />
          </div>
          <Footer />
        </div>
        </>
    );
}

export default About