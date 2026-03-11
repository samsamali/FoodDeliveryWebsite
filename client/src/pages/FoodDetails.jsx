import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { CircularProgress, Rating } from "@mui/material";
import Button from "../component/Button";
import FavoriteRounded from "@mui/icons-material/FavoriteRounded";
import { FavoriteBorderOutlined } from "@mui/icons-material";
import { useNavigate, useParams } from "react-router-dom";
import {
  addToCart,
  addToFavourite,
  deleteFromFavourite,
  getFavourite,
  getProductDetails,
} from "../Api";
import { openSnackbar } from "../redux/reducers/SnackbarSlice";
import { useDispatch } from "react-redux";

const Container = styled.div`
  padding: 20px 30px;
  padding-bottom: 200px;
  height:100%;
  display: flex;
  overflow-y: scroll;
  align-items:center;
  flex-direction: column;
  gap: 30px;
  @media (max-width : 768px) {
    padding: 20px 16px;
  }
  background : ${({theme}) => theme.bg}
`;

const Image = styled.img`
  height: 600px;
  border-radius: 12px;
  max-width: 500px;
  object-fit: cover;
  @media (max-width : 750px) {
    max-width: 400px;
    height: 400px;
  }
`;

const Wrapper = styled.div`
  flex:1;
  max-width: 1400px;
  display: flex;
  width: 100%;
  padding: 12px;
  @media (max-width: 750px) {
    flex-direction: column;
  }
`;

const ImageWrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const Details = styled.div`
  display : flex;
  gap: 18px;
  flex-direction: column;
  padding: 4px 10px;
  flex:1;
`;

const Title = styled.div`
  font-size: 28px;
  font-weight: 400;
  color: ${({theme}) => theme.text_primary};
`;

const Desc = styled.div`
  font-size: 18px;
  font-weight: 400;
  color: ${({theme}) => theme.text_primary};
`;

const Price = styled.div`
  display: flex;
  align-items:center;
  gap: 8px;
  font-size: 22px;
  font-weight: 500;
  color: ${({theme}) => theme.text_primary};
`;

const Span = styled.div`
  font-size: 16px;
  font-weight: 500;
  color: ${({theme}) => theme.text_secondary};
  text-decoration: line-through;
  text-decoration-color:${({theme}) => theme.text_secondary};
`;

const Percent = styled.div`
  font-size: 16px;
  font-weight: 500;
  color: green;
`;

const Ingredients = styled.div`
  font-size: 16px;
  font-weight: 500;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Items = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`;

const Item = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: ${({theme}) => theme.primary + 20};
  color: ${({theme}) => theme.primary};
  border-radius: 12px;
  font-size: 14px;
  padding: 4px 12px;
`;

const ButtonWrapper = styled.div`
  display: flex;
  gap: 16px;
  padding: 32px 0px;
  @media only screen and (max-width: 700px) {
    gap: 12px;
    padding: 12px 0px;
  }
`;

const FoodDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [favorite, setFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState(null);

const [imgError, setImgError] = useState(false);
const getImageUrl = (img) => {
  if (!img) return "/placeholder.jpg";
  return `/uploads/${img}`;
};

  const getProduct = async () => {
    setLoading(true);
    try {
      const res = await getProductDetails(id);
      setProduct(res.data);
    } catch (err) {
      dispatch(openSnackbar({ message: "Failed to load product", severity: "error" }));
    } finally {
      setLoading(false);
    }
  };

  const removeFavourite = async () => {
    setFavoriteLoading(true);
    const token = localStorage.getItem("foodeli-app-token");
    if (!token) {
      dispatch(openSnackbar({ message: "Please login first", severity: "warning" }));
      setFavoriteLoading(false);
      return;
    }
    try {
      await deleteFromFavourite(token, { productId: id });
      setFavorite(false);
      dispatch(openSnackbar({ message: "Removed from favorites", severity: "success" }));
    } catch (err) {
      dispatch(openSnackbar({ message: err.response?.data?.message || err.message, severity: "error" }));
    } finally {
      setFavoriteLoading(false);
    }
  };

  const addFavourite = async () => {
    setFavoriteLoading(true);
    const token = localStorage.getItem("foodeli-app-token");
    if (!token) {
      dispatch(openSnackbar({ message: "Please login first", severity: "warning" }));
      setFavoriteLoading(false);
      return;
    }
    try {
      await addToFavourite(token, { productId: id });
      setFavorite(true);
      dispatch(openSnackbar({ message: "Added to favorites", severity: "success" }));
    } catch (err) {
      dispatch(openSnackbar({ message: err.response?.data?.message || err.message, severity: "error" }));
    } finally {
      setFavoriteLoading(false);
    }
  };

  const checkFavorite = async () => {
    const token = localStorage.getItem("foodeli-app-token");
    if (!token) return;
    setFavoriteLoading(true);
    try {
      const res = await getFavourite(token);
      const isFav = res.data.some((fav) => fav._id === id);
      setFavorite(isFav);
    } catch (err) {
      // ignore
    } finally {
      setFavoriteLoading(false);
    }
  };

  useEffect(() => {
  const loadData = async () => {
    await getProduct();
    await checkFavorite();
  };
  loadData();
}, [id]); // sirf id pe depend karein, functions andar define karein

  const addCart = async () => {
    const token = localStorage.getItem("foodeli-app-token");
    if (!token) {
      dispatch(openSnackbar({ message: "Please login first", severity: "warning" }));
      return;
    }
    setCartLoading(true);
    try {
      await addToCart(token, { productId: id, quantity: 1 });
      dispatch(openSnackbar({ message: "Added to cart", severity: "success" }));
      navigate("/cart");
    } catch (err) {
      dispatch(openSnackbar({ message: err.response?.data?.message || err.message, severity: "error" }));
    } finally {
      setCartLoading(false);
    }
  };

  if (loading) return <CircularProgress />;
  if (!product) return null;

  return (
    <Container>
      <Wrapper>
        <ImageWrapper>
          <Image
  src={getImageUrl(product.img)}
  alt={product.name}
  onError={(e) => {
    if (!imgError) {
      e.target.src = '/placeholder.jpg';
      setImgError(true);
    }
  }}
/>
        </ImageWrapper>
        <Details>
          <div>
            <Title>{product.name}</Title>
          </div>
          <Rating value={product?.rating || 3.5} readOnly />
          <Price>
            ${product.price.org} <Span>${product.price.mrp}</Span>{" "}
            <Percent>({product.price.off}% Off)</Percent>
          </Price>
          <Desc>{product.desc}</Desc>
          <Ingredients>
            Ingredients
            <Items>
              {product.ingredients?.map((ing, idx) => (
                <Item key={idx}>{ing}</Item>
              ))}
            </Items>
          </Ingredients>
          <ButtonWrapper>
            <Button
              text="Add to cart"
              full
              outlined
              isLoading={cartLoading}
              onClick={addCart}
            />
            <Button text="Order Now" onClick={addCart} full />
            <Button
              leftIcon={
                favorite ? (
                  <FavoriteRounded sx={{ fontSize: "22px", color: "red" }} />
                ) : (
                  <FavoriteBorderOutlined sx={{ fontSize: "22px" }} />
                )
              }
              full
              outlined
              isLoading={favoriteLoading}
              onClick={() => (favorite ? removeFavourite() : addFavourite())}
            />
          </ButtonWrapper>
        </Details>
      </Wrapper>
    </Container>
  );
};

export default FoodDetails;