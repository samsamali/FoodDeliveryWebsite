import React, { useEffect, useState } from "react";
import styled from "styled-components";
import ProductsCard from "../component/card/ProductsCard";
import { getFavourite } from "../Api";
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
  @media (max-width: 768px) {
    padding: 20px 12px;
  }
  background: ${({ theme }) => theme.bg};
`;

const Title = styled.div`
  font-size: 28px;
  font-weight: 500;
  display: flex;
  justify-content: ${({ center }) => (center ? "center" : "")};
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

const Section = styled.div`
  max-width: 1400px;
  padding: 32px 16px;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const Favourites = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);

  const getProduct = async () => {
    setLoading(true);
    const token = localStorage.getItem("foodeli-app-token"); // ✅ fixed token key
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const res = await getFavourite(token);
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to load favourites", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProduct();
  }, []);

  return (
    <Container>
      <Section>
        <Title>Your Favourites</Title>
        <CardWrapper>
          {loading ? (
            <CircularProgress />
          ) : products.length === 0 ? (
            <p>No favourites yet.</p>
          ) : (
            products.map((product) => (
              <ProductsCard key={product._id} product={product} />
            ))
          )}
        </CardWrapper>
      </Section>
    </Container>
  );
};

export default Favourites;