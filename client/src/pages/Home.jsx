import HeaderImage from "../utils/images/Header.png";
import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { category } from "../utils/data";
import ProductCategoryCard from "../component/card/ProductCategoryCard";
import ProductsCard from "../component/card/ProductsCard";
import { getAllProducts } from "../Api";
import { CircularProgress } from "@mui/material";

const Container = styled.div`
  padding: 20px 30px;
  padding-bottom: 200px;
  height: 100%;
  display: flex;
  overflow-y: scroll;
  align-items: center;
  flex-direction: column;
  gap: 30px;
  background: ${({ theme }) => theme.bg};
  @media (max-width: 768px) {
    padding: 20px 12px;
  }
`;

const Section = styled.div`
  max-width: 1400px;
  width: 100%;
  padding: 32px 16px;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const Img = styled.img`
  width: 100%;
  max-width: 1200px;
  border-radius: 20px;
`;

const Title = styled.div`
  font-size: 28px;
  font-weight: 500;
  display: flex;
  justify-content: ${({ center }) => (center ? "center" : "flex-start")};
  align-items: center;
`;

const CardWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  justify-content: center;
  @media (max-width: 760px) {
    gap: 16px;
  }
`;

const Home = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    setLoading(true);
    try {
      const res = await getAllProducts();
      console.log("Products fetched:", res.data); // Debugging line
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching products:", err);
      // Optionally show error message to user via snackbar
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <Container>
      <Section>
        <Img src={HeaderImage} alt="Header" />
      </Section>

      

      <Section>
        <Title>Most Popular</Title>
        {loading ? (
          <div style={{ display: "flex", justifyContent: "center" }}>
            <CircularProgress />
          </div>
        ) : products.length === 0 ? (
          <p style={{ textAlign: "center" }}>No products found.</p>
        ) : (
          <CardWrapper>
            {products.map((item) => (
  <ProductsCard key={item._id} product={item} />
))}
          </CardWrapper>
        )}
      </Section>
    </Container>
  );
};

export default Home;