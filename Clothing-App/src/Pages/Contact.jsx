import Navbar from '../Components/Navbar.jsx'
import Footer from '../Components/Footer.jsx'
import { useState } from 'react';

function Contact(){
    const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "907a7ba5-d62c-4b5d-80f1-2ada5fbba680");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if (data.success) {
        event.target.reset();

        setTimeout(() => {
            setResult("");

        }, 3000)
    }
    setResult(data.success ? "Success!" : "Error");
  };

    return(
        <form onSubmit={onSubmit}>
            <Navbar />
        <div className="contact">
            <h1>Contact us</h1>
            <div className="contact-box">
                <h3>write us</h3>
                <hr className='contact-subheading'></hr>
                <div className='contact-content'>
                <div className='first-row'>
                    <div className='contact-name'>
                <label>Name
                <input type="text" name="name" placeholder="Name" required />
                </label>
                </div>
                 <div className='contact-name'>
                <label>Email
                    <input type="text" name="text" placeholder="Email" required />
                </label>
                </div>
                </div>
                <div className='second-row'>
                    <label>Phone Number
                        <input type="text" name="number" placeholder="Number" required />
                    </label>
                </div>
                <div className='third-row'>
                     <label>What can we do for you?
                        <textarea placeholder="Message" name="message" required></textarea>
                    </label>
                </div>
                <button type="submit">Submit</button>
                <p>{result}</p>
                </div>
            </div>
        </div>
        <div className='contact-footer'>
        <Footer />
        </div>
        </form>
    );
}

export default Contact