import React from 'react';
import Navbar from './Components/Navbar.jsx';
import Footer from './Components/Footer.jsx';
import Promotion from './Components/Promotion.jsx';
import Carousel from './Components/Carousel.jsx';
import ShopColumn from './Components/ShopColumn.jsx';
import ShopNow from './Components/ShopNow.jsx';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

function App() {
  return(
  <>
  <Navbar />
  <Promotion />
  <Carousel />
  <ShopColumn />
  <ShopNow />
  <Footer />
  </>
  );
}

export default App
