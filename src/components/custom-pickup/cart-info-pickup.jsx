/* eslint-disable */
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function cartInfoPickup() {
  return (
    <>
      <Container fluid className="mt-3">
        <Row className="justify-content-between">
          <Col xs="4" className="pb-2 pb-sm-0 align-self-center" sm="auto" md="6" sm={2}>
            <img src="/assets/images/infinity_web_logo_dark.png" alt="infinity" width="138px" height="32px" className="img-fluid"></img>
          </Col>
          <Col sm="auto" xs="4" md="2" className="text-right  align-self-center pt-3 pt-sm-0 " style={{ color: '#E89828' }} sm={2}>
            <Link
              to={{
                pathname: '/pickup-service',
                state: { from: '/pickup-service' },
              }}
              style={{ color: '#F9B123' }}
            >
              Delivery Service
            </Link>
          </Col>
          <Col xs="4" sm="auto" md="2" className="pt-3 pt-sm-0 ">
            <img className="img-fluid" src="/assets/images/shopping-cart.svg" alt="shoping cart"></img>
            <span className="pl-2">
              My cart
              <br />
              <span className="pl-4">Rs. 0.00</span>
            </span>
          </Col>
        </Row>
      </Container>
    </>
  );
}
