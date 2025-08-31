import { Component } from "react";
import styled from "styled-components";

const Nav = styled.div`
  width: 100%;
  height: 70px;
  background: linear-gradient(170deg, #1bc059, #0d47a1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
`;

const Title = styled.div`
  font-size: 30px;
  color: #fff;
  font-weight: 600;
  font-family: "Times New Roman", Times, serif;
  text-transform: uppercase;
  margin-left: 20px;
  &:hover {
    color: #0f0;
  }
`;

const CartIconContainer = styled.div`
  position: relative;
  cursor: pointer;
`;

const CartImg = styled.img`
  height: 48px;
  margin-right: 20px;
`;

const CartCount = styled.span`
  background-color: yellow;
  border-radius: 50%;
  padding: 4px 8px;
  position: absolute;
  right: 10px;
  top: -5px;
  font-size: 12px;
 
`;

class Navbar extends Component {
  
  render() {
    const { cartCount } = this.props;
    return (
      <>
        <Nav>
          <Title>Movie App</Title>
          <CartIconContainer>
            <CartImg
              src="https://cdn-icons-png.flaticon.com/128/726/726496.png"
              alt="Cart icon"
            />
            <CartCount>
              {cartCount}
            </CartCount>
          </CartIconContainer>
        </Nav>
      </>
    );
  }
}

export default Navbar;
