/* eslint-disable */ 
import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Button from "../common/button/button";
import { AiOutlineEdit } from "react-icons/ai";
import { useHistory } from "react-router-dom";

export default function Yourorder({ submitForm, btnTxt }) {
  const history = useHistory();
  const [orders] = useState([
    {
      quantity: "1x",
      size: "Medium",
      price: "$40.00",
    },
    {
      quantity: "3x",
      size: "Large",
      price: "$20.00",
    },
    {
      quantity: "1x",
      size: "Huge",
      price: "$40.00",
    },
    {
      quantity: "1x",
      size: "Small",
      price: "$40.00",
    },
  ]);
  return (
    <>
      <Container fluid className="your-order  ">
        <Row>
          <Col xs="12" className="p-3">
            Your Order
          </Col>
          <Col
            xs="11"
            className="text-center ml-4 mb-2"
            style={{
              height: "2px",
              width: "90%",
              backgroundColor: "lightGray",
            }}
          ></Col>
        </Row>

        <Row>
          {orders.map((order) => {
            return (
              <>
                <Col sm="4">
                  <Row>
                    <Col className="text-center i">
                      <span className="item-quantity">{order.quantity}</span>
                    </Col>
                    <Col className="text-left">
                      <span className="item-size">{order.size}</span>
                    </Col>
                  </Row>
                </Col>
                <Col sm="8" className="text-right pr-4">
                  <span className="item-size"> {order.price}</span>
                </Col>
                <Col
                  xs="11"
                  className="text-center ml-4 my-2"
                  style={{
                    height: "1px",
                    width: "90%",
                    backgroundColor: "lightGray",
                  }}
                ></Col>
              </>
            );
          })}
        </Row>
        <Row>
          <Col sm="6" className=""></Col>
          <Col sm="6" className="text-right">
            <Row className="justify-content-between">
              <Col className="text-left">
                <p className="chargers">
                  Subtotal: <br />
                  Service charge: <br />
                  Delivery Fee: <br />
                </p>
              </Col>
              <Col className="charges-value">
                <p>
                  Rs.100.00 <br />
                  Rs.10.00
                  <br />
                  Rs.10.00
                  <br />
                </p>
              </Col>
            </Row>
          </Col>
          <Col
            xs="11"
            className="text-center ml-4 my-2"
            style={{
              height: "1px",
              width: "90%",
              backgroundColor: "lightGray",
            }}
          ></Col>
        </Row>
        <Row>
          <Col className="text-left order-total-text" xs="6">
            Order Total
          </Col>
          <Col className="text-right order-total-value " xs="6">
            Rs.2740.00
          </Col>
          <Col
            xs="11"
            className="text-center ml-4 my-2"
            style={{
              height: "1px",
              width: "90%",
              backgroundColor: "lightGray",
            }}
          ></Col>
        </Row>
        <Row className="pb-2">
          <Col xs="12" className="order-total-value">
            Payment Method
          </Col>

          <Col xs="11" className="bg-white order-mc ml-3 mt-3">
            <Row className="my-2">
              <Col xs="12">
                <img src="/assets/images/icon_mastercard.png" alt="payment" />
                <span className="pl-2 mc-text">Mastercard</span>
              </Col>
            </Row>
            <Row>
              <Col xs="6" className="text-center pl-4">
                **** **** **** 1234
              </Col>
              <Col xs="6" className="text-right">
                <img
                  src="/assets/images/icon_arrow_payment_options.png"
                  alt="pay"
                />
                {/* <img src="/assets/images/icon_arrow_payment_options.png" /> */}
                <AiOutlineEdit
                  color="#e89828"
                  size={25}
                  onClick={() => history.push(`/payment`)}
                />
              </Col>
              <Col xs="12" className="mc-exp pl-5 ml-3 mt-2 mb-2">
                Exp 06/24
              </Col>
            </Row>
          </Col>
          <Col xs="12" className="text-center mt-4">
            <Button
              className="confirm-pu"
              text={btnTxt}
              onClick={() => submitForm.submitForm()}
            ></Button>
          </Col>
        </Row>
      </Container>
    </>
  );
}
