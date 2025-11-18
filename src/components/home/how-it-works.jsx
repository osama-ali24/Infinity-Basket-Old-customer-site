/* eslint-disable */
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Card from '../common/card/card';
import Line from '../common/line';
export default function Howitworks() {
  return (
    <>
      <Container className="my-3">
        <Row className="m-4 justify-content-center">
          <Col xs="12" className="text-center  ">
            <span className="DMSans-Medium">How it works</span>
          </Col>
          <Col xs="1" className="text-center">
            <Line></Line>
          </Col>
        </Row>
        <Row className="  justify-content-md-between justify-content-center">
          <Col xs="12" sm="6" md="4" lg="auto" className="my-2  pl-4 m-md-0 pl-md-1 pl-lg-3 text-center ">
            {
              <Card
                image="/assets/images/shop_product.png"
                title="Shop for the products you love"
                text="Whether you are planning a takeaway meal or weekly groceries, our comprehensive
                list will help you shop products you need."
              />
            }
          </Col>
          <Col xs="12" sm="6" md="4" lg="auto" className="my-2  text-center pl-4 m-md-0 pl-md-0">
            {
              <Card
                image="/assets/images/ondemand_1.png"
                title="Get on-demand delivery or pickup"
                text="Opt for a pick-up service or delivery straight to your door, when you download the
                infinity app."
              />
            }
          </Col>
          <Col lg="auto" sm="4" xs="12" md="4" className="my-2 pl-4 pl-sm-2 mr-sm-5  m-md-0 pl-md-0 pr-md-0">
            <Card
              image="/assets/images/save_time_2.png"
              title="Save time & money"
              text="With infinity, you can be rest assured you will have access to our money guarantee
              policy and fast delivery."
            />
          </Col>
        </Row>
      </Container>
    </>
  );
}
