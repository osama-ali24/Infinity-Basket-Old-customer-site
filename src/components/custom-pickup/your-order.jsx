/* eslint-disable */
import React, { useState, useContext, useEffect, useMemo } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useHistory } from 'react-router-dom';
import Button from '../common/button/button';
import { AppContext } from '../../global';
export default function Yourorder({ submitForm, btnTxt, distance, subTotal, sizeCharges, isCard, kmCharges, userCardData, temp }) {
  const history = useHistory();
  const { global, setGlobal } = useContext(AppContext);

  const [cardToShow, setCardToShow] = useState();
  useEffect(() => {}, [distance]);

  return (
    <>
      <Container className="your-order mt-3">
        {/* <Row>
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
        </Row> */}

        {/* <Row>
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
        </Row> */}

        <Row className="pt-2">
          <Col xs="12" className="order-total-value">
            <span className="pl-3">Payment Method</span>
          </Col>

          {isCard ? (
            <Col xs="11" className="bg-white order-mc ml-3 mt-3" onClick={() => history.push({ pathname: '/payment', state: { temp } })}>
              {/* <Row className="my-2">
                <Col xs="12">
                  <img src="/assets/images/icon_mastercard.png" alt="payment" />
                  <span className="pl-2 mc-text">Visa</span>
                </Col>
              </Row> */}
              <Row className="my-3 ">
                <Col xs="10" sm="10" className="pl-md-4">
                  <span className="pr-4 pr-sm-5 pl-sm-3 mc-text">Visa</span>
                  **** **** **** {userCardData[0] && userCardData[0].lastFour}
                  <br></br>
                  <span className="pl-5 ml-2 pl-sm-5 ml-sm-5">
                    Exp {userCardData[0] && userCardData[0].expMonth}/{userCardData[0] && userCardData[0].expYear}
                  </span>
                </Col>
                <Col xs="2" sm="2" className="text-right pt-3">
                  <img
                    src="/assets/images/icon_arrow_payment_options.png"
                    alt="go"
                    // onClick={() =>
                    // history.push({ pathname: "/payment", state: {} })
                    // }
                  />
                </Col>
                {/* <Col xs="12" className="mc-exp pt-0 mt-0 ">
                  <span className="ml-5 pl-5">
                    Exp {userCardData[0] && userCardData[0].expMonth}/{userCardData[0] && userCardData[0].expYear}
                  </span>
                </Col> */}
              </Row>
            </Col>
          ) : (
            <Col xs="12" className="mt-1">
              <Row>
                <Col xs="11" className="addCard" onClick={() => history.push({ pathname: '/payment', state: { temp } })}>
                  <Row className="pt-2 pb-2">
                    <Col xs="3" className="align-self-center align-content-center">
                      <img src="/assets/images/icon_mastercard.png" alt="payment add"></img>
                    </Col>
                    <Col xs="7">
                      <p className="mt-2 text-md-right ">Please add payment</p>
                    </Col>
                    <Col xs="2">
                      <img
                        className="img-fluid mt-2"
                        src="/assets/images/icon_arrow_payment_options.png"
                        alt="go"
                        onClick={() => history.push('/payment')}
                      />
                    </Col>
                  </Row>
                </Col>
              </Row>
            </Col>
          )}
        </Row>
        <div className="pinfo mt-4">
          <Row className="justify-content-around">
            <Col sm="12">
              <Row className="justify-content-around">
                <Col className="pl-4 pt-3 ">
                  <p className="chargers pt-2 ">
                    Distance: <br />
                    Delivery Charges:
                    <br />
                  </p>
                </Col>
                <Col className="charges-value pr-4 pr-sm-4  pt-4 text-right">
                  <p>
                    <span>{distance ? `${parseFloat(distance).toFixed(2)} km` : 'Set PickUp & Drop Off'}</span>

                    <br />
                    {kmCharges !== 0 ? `Rs.${parseFloat(kmCharges).toFixed(2)}` : 'Rs.' + sizeCharges}
                    <br />
                  </p>
                </Col>
              </Row>
            </Col>
            {/* <Col
            xs="11"
            className="text-center ml-4 my-2"
            style={{
              height: "1px",
              width: "90%",
              backgroundColor: "lightGray",
            }}
          ></Col> */}
          </Row>
          <Row className="pb-2">
            <Col className="text-left order-total-text pl-4" xs="6">
              Order Total
            </Col>
            <Col className="text-right order-total-value pr-4 " xs="6">
              {subTotal ? `Rs.${parseFloat(subTotal).toFixed(2)}` : 'Rs.0'}
            </Col>
          </Row>
        </div>
        <Row>
          <Col xs="12" className="text-center mt-4 mb-3">
            <Button
              className="confirm-pu"
              text={submitForm.isSubmitting ? 'Confirming Delivery ....' : btnTxt}
              onClick={() => submitForm.submitForm()}
              disabled={submitForm.isSubmitting}
            ></Button>
          </Col>
        </Row>
      </Container>
    </>
  );
}
