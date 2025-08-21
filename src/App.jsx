import {Route, Routes} from "react-router-dom";
import Navbar from "./components/NavbarBootstrap";
import Home from "./components/Home";
import Products from "./components/Products";
import Movies from "./components/movies";
import Footer from "./components/Footer";
import NavbarBootstrap from "./components/NavbarBootstrap";


function App() {
  

  return (
    <>
      
      <NavbarBootstrap/>
      <Routes>
        <Route index element={<Home/>}/>
        <Route path="/Products" elements={<Products/>}/>
        <Route path="/Movies" element={<Movies/>}/>
              
      </Routes>
      <Footer/>

    </>
  );
}

export default App;
