import styled, { ThemeProvider } from "styled-components"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./component/navbar";
import {lightTheme} from "./utils/Themes"
import Home from "./pages/Home";
import { useState } from "react";
import Authentication from "./pages/Authentication";
import Documentation from "./pages/Documentation";
import Favourites from "./pages/favourites";
import Order from "./pages/Order";
import Cart from "./pages/Cart";
import FoodDetails from "./pages/FoodDetails"
import FoodListing from "./pages/Foodlisting"
import ProductDetails from "./pages/ProductDetails";
import { useSelector } from "react-redux";

const Container = styled.div``;
function App() {
  const [openAuth, setOpenAuth] = useState(false);
  const { currentUser } = useSelector((state) => state.user);
  return (
    <ThemeProvider theme={lightTheme}>
      <BrowserRouter>
        <Container>
          <Navbar setOpenAuth={setOpenAuth} openAuth={openAuth} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/favorite" element={<Favourites />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/shop/:id" element={<ProductDetails />} />
            <Route path="/order" element={<Order />} />
            <Route path="/dishes/:id" element={<FoodDetails />} />
            <Route path="/dishes" element={<FoodListing />} />
            <Route path="/documentation" element={<Documentation />} />
          </Routes>
          {openAuth && (
            <Authentication setOpenAuth={setOpenAuth} openAuth={openAuth} />
          )}
        </Container>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;