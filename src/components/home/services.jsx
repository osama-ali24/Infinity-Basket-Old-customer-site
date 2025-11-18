/* eslint-disable */
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import TagHomeComponent from '../../components/common/tag-home-component';

export default function Services() {
  return (
    <>
      <Container>
        <Row className="py-3 bg-app-green tagtext  ml-0">
          <Col>
            <TagHomeComponent></TagHomeComponent>
          </Col>
        </Row>
        <Row className="my-5  justify-content-around  ml-md-0  ml-sm-2  ml-sm-0 pt-3 pl-sm-5 text-center services-border">
          <Col xs="12" className="text-center pl-5 pl-sm-0" sm="6" lg="3">
            <Row className="landing-page-icons-row">
              <Col xs="3" sm="3" className="text-sm-left text-right">
                <img className="pr-2 landing-page-icons" src="/assets/images/image2.png" alt="fast delivery"></img>
              </Col>
              <Col xs="9" sm="9" className="text-left mt-3 pt-1">
                <p>Fast Delivery</p>
                {/* <p>Within 30 to 60 minutes</p> */}
              </Col>
            </Row>
          </Col>
          <Col xs="12" sm="6" lg="3" className="text-center pl-5 pl-sm-0">
            <Row className="landing-page-icons-row">
              <Col xs="3" sm="3" className="text-sm-left text-right">
                <img className="pr-2 landing-page-icons" src="/assets/images/image3.png" alt="monye gurantee"></img>
              </Col>
              <Col xs="9" sm="9" className="text-left mt-auto">
                <p className="twotext">100% Money Guarantee</p>
                {/* <p>Within 30 to 60 minutes</p> */}
              </Col>
            </Row>
          </Col>
          <Col xs="12" sm="6" lg="3" className="text-center pl-5 pl-sm-0">
            <Row className="landing-page-icons-row">
              <Col xs="3" sm="3" className="text-sm-left text-right">
                <img className="pr-2 landing-page-icons" src="/assets/images/image1.png" alt="help"></img>
              </Col>
              <Col xs="9" sm="9" className="text-left mt-auto">
                {/* <span>Help Center</span> */}
                <p className="">24/7 Customer Support</p>
              </Col>
            </Row>
          </Col>

          <Col xs="12" sm="6" lg="3" className="text-center pl-5 pl-sm-0">
            <Row className="landing-page-icons-row">
              <Col xs="3" className="text-left">
                <img className="pr-2 oneimage landing-page-icons" src="/assets/images/image4.png" alt="payment method"></img>
              </Col>
              <Col xs="9" sm="9" className="text-left">
                {/* <span>Payment Method</span> */}
                <p className="oneimagetext pt-lg-2">Safe and Secure Payment Options</p>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </>
  );
}
