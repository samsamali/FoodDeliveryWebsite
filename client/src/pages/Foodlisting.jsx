import React, { useEffect, useState } from "react";
import styled from "styled-components";
import ProductCard from "../component/card/ProductsCard";
import { filter } from "../utils/data";
import { CircularProgress, Slider } from "@mui/material";
import axios from "axios";

// Styled Components (Aapka original style yahan rahega)
const Container = styled.div`
  padding: 20px 30px;
  padding-bottom: 200px;
  height: 100%;
  display: flex;
  overflow-y: scroll;
  align-items: flex-start; /* Changed to start for better layout */
  flex-direction: row;
  gap: 30px;
  @media (max-width: 700px) {
    flex-direction: column;
    padding: 20px 12px;
  }
  background: ${({ theme }) => theme.bg};
`;

const Filter = styled.div`
  background: white;
  width: 100%;
  max-width: 300px;
  flex: 1;
  padding: 20px 16px;
  border-radius: 10px;
  box-shadow: 0 0 10px rgba(0,0,0,0.05);
  @media (max-width: 700px) {
    max-width: 100%;
  }
`;

const Menu = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Products = styled.div`
  flex: 3;
`;

const CardWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  justify-content: flex-start;
  @media (max-width: 760px) {
    gap: 16px;
    justify-content: center;
  }
`;

const FilterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 12px;
`;

const Title = styled.div`
  font-size: 20px;
  font-weight: 500;
`;

const Item = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const Selectableitem = styled.div`
  cursor: pointer;
  display: flex;
  border: 1px solid ${({ theme }) => theme.text_secondary + 50};
  color: ${({ theme }) => theme.text_secondary + 90};
  border-radius: 8px;
  padding: 4px 12px;
  width: fit-content;
  font-size: 14px;
  transition: all 0.3s ease;

  ${({ selected, theme }) =>
    selected &&
    `
    border: 1px solid ${theme.primary};
    color: white;
    background: ${theme.primary};
    font-weight: 500;
  `}
`;

const Foodlisting = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  // Fetch products function
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.append("minPrice", priceRange[0]);
      params.append("maxPrice", priceRange[1]);
      
      if (selectedCategories.length > 0) {
        // Backend expects category string
        params.append("category", selectedCategories.join(","));
      }

      const response = await axios.get(`http://localhost:8080/api/food?${params.toString()}`);
      setProducts(response.data);
    } catch (err) {
      console.error("Error fetching products:", err);
      setProducts([]); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [priceRange, selectedCategories]);

  return (
    <Container>
      <Filter>
        <Menu>
          {filter.map((filters, index) => (
            <FilterSection key={index}>
              <Title>{filters.name}</Title>
              {filters.value === "price" ? (
                <Slider
                  value={priceRange}
                  min={0}
                  max={1000}
                  valueLabelDisplay="auto"
                  marks={[
                    { value: 0, label: "$0" },
                    { value: 1000, label: "$1000" },
                  ]}
                  onChange={(e, newValue) => setPriceRange(newValue)}
                />
              ) : filters.value === "category" ? (
                <Item>
                  {filters.items.map((item) => (
                    <Selectableitem
                      key={item}
                      selected={selectedCategories.includes(item)}
                      onClick={() =>
                        setSelectedCategories((prev) =>
                          prev.includes(item)
                            ? prev.filter((cat) => cat !== item)
                            : [...prev, item]
                        )
                      }
                    >
                      {item}
                    </Selectableitem>
                  ))}
                </Item>
              ) : null}
            </FilterSection>
          ))}
        </Menu>
      </Filter>

      <Products>
        <CardWrapper>
          {loading ? (
            <CircularProgress />
          ) : products.length > 0 ? (
            products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <div style={{ padding: "20px", textAlign: "center", width: "100%" }}>
              <h3>No products found for this filter.</h3>
            </div>
          )}
        </CardWrapper>
      </Products>
    </Container>
  );
};

export default Foodlisting;