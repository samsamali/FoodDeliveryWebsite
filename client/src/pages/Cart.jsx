import React, { useEffect, useState } from "react";
import styled from "styled-components";
import TextInput from "../component/TextInput";
import Button from "../component/Button";
import { deleteFromCart, getCart, placeOrder, addToCart } from "../Api";
import { openSnackbar } from "../redux/reducers/SnackbarSlice";
import { DeleteOutline } from "@mui/icons-material";
import { CircularProgress } from "@mui/material";
import { useDispatch } from "react-redux";

// Image helper
const getImageUrl = (img) => {
  if (!img) return "/placeholder.jpg";
  return `/uploads/${img}`;
};

const Container = styled.div`
  padding: 20px 30px;
  padding-bottom: 200px;
  height: 100%;
  overflow-y: scroll;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 30px;
  @media (max-width: 768px) {
    padding: 20px 12px;
  }
  background: ${({ theme }) => theme.bg};
`;

const ProDesc = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_primary};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Section = styled.div`
  width: 100%;
  max-width: 1400px;
  padding: 32px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 22px;
  gap: 28px;
`;

const Title = styled.div`
  font-size: 28px;
  font-weight: 500;
  display: flex;
  justify-content: ${({ $center }) => ($center ? "center" : "space-between")};
  align-items: center;
`;

const Wrapper = styled.div`
  display: flex;
  gap: 32px;
  width: 100%;
  padding: 12px;
  @media (max-width: 750px) {
    flex-direction: column;
  }
`;

const Left = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  @media (max-width: 750px) {
    flex: 1.2;
  }
`;

const Table = styled.div`
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 30px;
  ${({ $head }) => $head && `margin-bottom: 22px`}
`;

const TableItem = styled.div`
  ${({ $flex }) => $flex && `flex: 1; `}
  ${({ $bold }) => $bold && `font-weight: 600; font-size: 18px;`}
`;

const Counter = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.text_secondary + 40};
  border-radius: 8px;
  padding: 4px 12px;
`;

const Product = styled.div`
  display: flex;
  gap: 16px;
`;

const Img = styled.img`
  height: 80px;
  width: 80px;
  object-fit: cover;
  border-radius: 8px;
`;

const Details = styled.div`
  max-width: 100px;
  @media (max-width: 700px) {
    max-width: 60px;
  }
`;

const Protitle = styled.div`
  color: ${({ theme }) => theme.primary};
  font-size: 16px;
  font-weight: 500;
`;

const Right = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  @media (max-width: 750px) {
    flex: 0.8;
  }
`;

const Subtotal = styled.div`
  font-size: 22px;
  font-weight: 600;
  display: flex;
  justify-content: space-between;
`;

const Delivery = styled.div`
  font-size:18px;
  font-weight:500;
  display:flex;
  gap: 6px;
  flex-direction: column;
`;

const Cart = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [reload, setReload] = useState(false);
  const [buttonLoad, setButtonLoad] = useState(false);
  const [deliveryDetails, setDeliveryDetails] = useState({
    firstName: "",
    lastName: "",
    emailAddress: "",
    phoneNumber: "",
    completeAddress: "",
  });

  const dispatch = useDispatch();

  const getAllProducts = async () => {
    setLoading(true);
    const token = localStorage.getItem("foodeli-app-token");
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const res = await getCart(token);
      console.log("Cart items fetched:", res.data);
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to load cart:", err);
      dispatch(openSnackbar({ message: "Failed to load cart", severity: "error" }));
    } finally {
      setLoading(false);
    }
  };

  const calculateSubTotal = () => {
    return products.reduce(
      (total, item) => total + (item.quantity || 0) * (item?.product?.price?.org || 0),
      0
    );
  };

  const convertAddressToString = (addressObj) => {
    return `${addressObj.firstName} ${addressObj.lastName}, ${addressObj.completeAddress}, ${addressObj.phoneNumber}, ${addressObj.emailAddress}`;
  };

  const PlaceOrder = async () => {
    setButtonLoad(true);
    try {
      const isDeliveryDetailsFilled =
        deliveryDetails.firstName &&
        deliveryDetails.lastName &&
        deliveryDetails.completeAddress &&
        deliveryDetails.phoneNumber &&
        deliveryDetails.emailAddress;

      if (!isDeliveryDetailsFilled) {
        dispatch(
          openSnackbar({
            message: "Please fill in all required delivery details",
            severity: "error",
          })
        );
        setButtonLoad(false);
        return;
      }

      const token = localStorage.getItem("foodeli-app-token");
      if (!token) {
        dispatch(openSnackbar({ message: "Please login first", severity: "warning" }));
        setButtonLoad(false);
        return;
      }

      const totalAmount = calculateSubTotal().toFixed(2);
      const orderDetails = {
        products,
        address: convertAddressToString(deliveryDetails),
        totalAmount,
      };
      await placeOrder(token, orderDetails);
      dispatch(
        openSnackbar({
          message: "Order placed successfully",
          severity: "success",
        })
      );
      setReload(!reload);
    } catch (err) {
      dispatch(
        openSnackbar({
          message: err.response?.data?.message || "Failed to place order",
          severity: "error",
        })
      );
    } finally {
      setButtonLoad(false);
    }
  };

  useEffect(() => {
    getAllProducts();
  }, [reload]);

  const addCart = async (id) => {
    const token = localStorage.getItem("foodeli-app-token");
    if (!token) {
      dispatch(openSnackbar({ message: "Please login first", severity: "warning" }));
      return;
    }
    try {
      await addToCart(token, { productId: id, quantity: 1 });
      setReload(!reload);
    } catch (err) {
      dispatch(
        openSnackbar({
          message: err.response?.data?.message || "Failed to add",
          severity: "error",
        })
      );
    }
  };

  const removeCart = async (id, quantity, type) => {
    const token = localStorage.getItem("foodeli-app-token");
    if (!token) return;
    try {
      let qnt = type === "full" ? null : (quantity > 0 ? 1 : null);
      await deleteFromCart(token, {
        productId: id,
        quantity: qnt,
      });
      setReload(!reload);
    } catch (err) {
      dispatch(
        openSnackbar({
          message: err.response?.data?.message || "Something went wrong",
          severity: "error",
        })
      );
    }
  };

  return (
    <Container>
      <Section>
        <Title $center={false}>Your Shopping Cart</Title>
        {loading ? (
          <CircularProgress />
        ) : products.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          <Wrapper>
            <Left>
              <Table $head>
                <TableItem $bold>Product</TableItem>
                <TableItem $bold>Price</TableItem>
                <TableItem $bold>Quantity</TableItem>
                <TableItem $bold>Subtotal</TableItem>
                <TableItem $bold></TableItem>
              </Table>
              {products.map((item) => (
                <Table key={item._id}>
                  <TableItem $flex>
                    <Product>
                      <Img 
                        src={getImageUrl(item?.product?.img)} 
                        alt={item?.product?.name}
                        onError={(e) => {
                          e.target.src = '/placeholder.jpg';
                        }}
                      />
                      <Details>
                        <Protitle>{item?.product?.name || "Product"}</Protitle>
                        <ProDesc>{item?.product?.desc || ""}</ProDesc>
                      </Details>
                    </Product>
                  </TableItem>
                  <TableItem>${item?.product?.price?.org || 0}</TableItem>
                  <TableItem>
                    <Counter>
                      <div
                        style={{ cursor: "pointer" }}
                        onClick={() => removeCart(item?.product?._id, item?.quantity - 1)}
                      >
                        -
                      </div>
                      {item?.quantity || 0}
                      <div
                        style={{ cursor: "pointer" }}
                        onClick={() => addCart(item?.product?._id)}
                      >
                        +
                      </div>
                    </Counter>
                  </TableItem>
                  <TableItem>
                    ${((item.quantity || 0) * (item?.product?.price?.org || 0)).toFixed(2)}
                  </TableItem>
                  <TableItem>
                    <DeleteOutline
                      sx={{ color: "red", cursor: "pointer" }}
                      onClick={() => removeCart(item?.product?._id, item?.quantity, "full")}
                    />
                  </TableItem>
                </Table>
              ))}
            </Left>
            <Right>
              <Subtotal>Subtotal: ${calculateSubTotal().toFixed(2)}</Subtotal>
              <Delivery>
                Delivery Details:
                <div>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <TextInput
                      $small
                      placeholder="First Name"
                      value={deliveryDetails.firstName}
                      handelChange={(e) =>
                        setDeliveryDetails({ ...deliveryDetails, firstName: e.target.value })
                      }
                    />
                    <TextInput
                      $small
                      placeholder="Last Name"
                      value={deliveryDetails.lastName}
                      handelChange={(e) =>
                        setDeliveryDetails({ ...deliveryDetails, lastName: e.target.value })
                      }
                    />
                  </div>
                  <TextInput
                    $small
                    placeholder="Email Address"
                    value={deliveryDetails.emailAddress}
                    handelChange={(e) =>
                      setDeliveryDetails({ ...deliveryDetails, emailAddress: e.target.value })
                    }
                  />
                  <TextInput
                    $small
                    placeholder="Phone no. +91 XXXXX XXXXX"
                    value={deliveryDetails.phoneNumber}
                    handelChange={(e) =>
                      setDeliveryDetails({ ...deliveryDetails, phoneNumber: e.target.value })
                    }
                  />
                  <TextInput
                    $small
                    rows="5"
                    textArea
                    placeholder="Complete Address (Address, State, Country)"
                    value={deliveryDetails.completeAddress}
                    handelChange={(e) =>
                      setDeliveryDetails({ ...deliveryDetails, completeAddress: e.target.value })
                    }
                  />
                </div>
              </Delivery>
              <Delivery>
                Payment Details:
                <div>
                  <TextInput $small placeholder="Card Number" />
                  <div style={{ display: "flex", gap: "6px" }}>
                    <TextInput $small placeholder="Expiry Date" />
                    <TextInput $small placeholder="CVV" />
                  </div>
                  <TextInput $small placeholder="Card Holder Name" />
                </div>
              </Delivery>
              <Button
                text="Place Order"
                small
                onClick={PlaceOrder}
                isLoading={buttonLoad}
                isDisabled={buttonLoad}
              />
            </Right>
          </Wrapper>
        )}
      </Section>
    </Container>
  );
};

export default Cart;