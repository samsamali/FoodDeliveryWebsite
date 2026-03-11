import React from "react";
import styled from "styled-components";
import { Rating } from "@mui/material";
const Container = styled.div`
display: flex;
justify-content: center;
align-items: center;
width: 100%;
height: 90%;
`
const Image = styled.img`
height: 600;
border-radius: 12px;
max-width: 500px;
object-fit: cover;
@media (max-width : 750px) {
max-width: 400px;
height: 400px;
}
`
const Wrapper = styled.div`
flex:1;
max-width: 1400px;
display: flex;
  width: 100%;
  padding: 12px;
  @media (max-width: 750px) {
    flex-direction: column;
  }
`
const ImageWrapper = styled.div`
flex: 1;
display: flex;
justify-content: center;
align-items: center;
`
const Details = styled.div`
display : flex;
gap: 18px;
flex-direction: column;
padding: 4px 10px;
flex:1;
`
const Title = styled.div`
font-size: 28px;
font-weight: 400;
color: ${({theme}) => theme.text_primary};
`
const Desc = styled.div`
font-size: 28px;
font-weight: 400;
color: ${({theme}) => theme.text_primary};
`
const Name = styled.div`
font-size: 16px;
font-weight: 400;
color: ${({theme}) => theme.text_primary};
`
const Price = styled.div`
display: flex;
align-items:center;
gap: 8px;
font-size: 22px;
font-weight: 500;
color: ${({theme}) => theme.text_primary};
`
const Span = styled.div`
font-size: 16px;
font-weight: 500;
color: ${({theme}) => theme.text_secondary + 60};
text-decoration: line-through;
text-decoration-color:${({theme}) => theme.text_secondary + 50};
`
const Percent = styled.div`
font-size: 16px;
font-weight: 500;
color: green;
`
const ProductDetails = () => {
    return (
           <Container>
            <Wrapper>
                <ImageWrapper>
                    <Image src="https://www.recipetineats.com/tachyon/2023/09/Crispy-fried-chicken-burgers_5.jpg" />
                </ImageWrapper>
                <Details>
                    <div>
                        <Title>Title</Title>
                        <Name>Name</Name>
                    </div>
                    <Rating value={3.5} />
                    <Price>
                        $120 
                        <Span>$200</Span>
                        <Percent>40% off</Percent>
                    </Price>
                    <Desc>Product Desc</Desc>
                </Details>
            </Wrapper>
           </Container>
    )
}
export default ProductDetails