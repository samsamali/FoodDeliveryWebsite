import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { CircularProgress, Rating } from "@mui/material";
import { FavoriteBorder, FavoriteRounded, ShoppingBagOutlined } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  addToCart,
  addToFavourite,
  deleteFromFavourite,
  getFavourite,
} from "../../Api";
import { openSnackbar } from "../../redux/reducers/SnackbarSlice";

const Card = styled.div`
  width: 300px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: all 0.3s ease-out;
  cursor: pointer;
  @media (max-width:600px) {
    width: 180px;
  }
`;

const Image = styled.img`
  width:100%;
  height:300px;
  border-radius: 6px;
  object-fit:cover;
  transition: all 0.3s ease-out;
  @media (max-width:600px) {
    width: 180px;
  }
`;

const Menu = styled.div`
  position:absolute;
  z-index: 10;
  color: ${({theme}) => theme.text_primary};
  top:14px;
  right:14px;
  display:none;
  flex-direction: column;
  gap: 12px;
`;

const Top = styled.div`
  display:flex;
  align-items:center;
  justify-content:center;
  position: relative;
  border-radius: 6px;
  transition: all 0.3s ease-out;
  &:hover {
    background-color: ${({theme}) => theme.black}
  }
  &:hover ${Image} {
    opacity: 0.9;
  }
  &:hover ${Menu} {
    display:flex;
  }
`;

const Rate = styled.div`
  position: absolute;
  z-index: 10;
  color: ${({theme}) => theme.text_primary};
  bottom : 8px;
  left: 8px;
  border-radius : 4px;
  padding: 4px 8px;
  background: white;
  display: flex;
  align-items:center;
  opacity: 0.9;
`;

const Title = styled.div`
  font-size: 16px;
  font-weight:700;
  color:${({theme}) => theme.text_primary};
`;

const MenuItem = styled.div`
  border-radius: 50%;
  width: 18px;
  height:18px;
  background:white;
  padding:8px;
  align-items:center;
  justify-content: center;
  z-index: 200;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Details = styled.div`
  display: flex;
  gap: 6px;
  flex-direction: column;
  padding:4px 10px;
`;

const Price = styled.div`
  display:flex;
  align-items: center;
  gap:8px;
  font-size: 18px;
  font-weight: 500;
  color: ${({theme}) => theme.text_primary};
  flex-wrap: wrap;
`;

const Desc = styled.div`
  font-size: 16px;
  font-weight:400;
  color:${({theme}) => theme.text_primary};
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp : 2;
  text-overflow: ellipsis;
  white-space:normal;
`;

const Percent = styled.div`
  font-size: 12px;
  font-weight:500;
  color:green;
`;

const Span = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: ${({theme}) => theme.text_secondary + 60};
  text-decoration: line-through;
  text-decoration-color: ${({theme}) => theme.text_secondary}
`;

const ProductsCard = ({ product }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [favorite, setFavorite] = useState(false);
  const [favoriteLoading, setFavoriteLoading] = useState(false);
  const [imgError, setImgError] = useState(false);

  const getImageUrl = (img) => {
  if (!img) return "/placeholder.jpg";
  return `/uploads/${img}`;
};
  const removeFavourite = async () => {
    setFavoriteLoading(true);
    const token = localStorage.getItem("foodeli-app-token");
    try {
      await deleteFromFavourite(token, { productId: product._id });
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
    try {
      await addToFavourite(token, { productId: product._id });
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
      const isFav = res.data.some((fav) => fav._id === product._id);
      setFavorite(isFav);
    } catch (err) {
      // ignore
    } finally {
      setFavoriteLoading(false);
    }
  };

  const addCart = async () => {
    const token = localStorage.getItem("foodeli-app-token");
    if (!token) {
      dispatch(openSnackbar({ message: "Please login first", severity: "warning" }));
      return;
    }
    try {
      await addToCart(token, { productId: product._id, quantity: 1 });
      dispatch(openSnackbar({ message: "Added to cart", severity: "success" }));
      navigate("/cart");
    } catch (err) {
      dispatch(openSnackbar({ message: err.response?.data?.message || err.message, severity: "error" }));
    }
  };

   useEffect(() => {
    checkFavorite();
  }, [product._id]); 

  return (
    <Card>
      <Top>
        <Image 
          src={getImageUrl(product?.img)} 
          alt={product?.name}
          onError={(e) => {
            if (!imgError) {
              e.target.src = '/placeholder.jpg';
              setImgError(true);
            }
          }}
        />
        <Menu>
          <MenuItem onClick={() => (favorite ? removeFavourite() : addFavourite())}>
            {favoriteLoading ? (
              <CircularProgress size={20} />
            ) : favorite ? (
              <FavoriteRounded sx={{ fontSize: "20px", color: "red" }} />
            ) : (
              <FavoriteBorder sx={{ fontSize: "20px" }} />
            )}
          </MenuItem>
          <MenuItem onClick={addCart}>
            <ShoppingBagOutlined sx={{ fontSize: "20px", color: "red" }} />
          </MenuItem>
        </Menu>
        <Rate>
           <Rating value={product?.rating || 3.5} sx={{ fontSize: "14px" }} readOnly />
        </Rate>
      </Top>
      <Details onClick={() => navigate(`/dishes/${product._id}`)}>
        <Title>{product?.name}</Title>
        <Desc>{product?.desc}</Desc>
        <Price>
          ${product?.price?.org}
          <Span>${product?.price?.mrp}</Span>
          <Percent>({product?.price?.off}% Off)</Percent>
        </Price>
      </Details>
    </Card>
  );
};

export default ProductsCard;