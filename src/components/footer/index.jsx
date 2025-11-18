/* eslint-disable */
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Input from '../common/input-group';
import { faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import SocialIcon from './social-icon';
import Payment from './payment';
import { useHistory } from 'react-router-dom';
import './footer.css';
import { Link } from 'react-router-dom';

export default function index() {
  const history = useHistory();
  return (
    <Container fluid className=" pt-5 mainCon ">
      <Container className="">
        <Row className="justify-content-center justify-content-md-between">
          <Col xs={12} sm={12} md="3" lg={3} className="text-white pl-lg-5 mb-3 mt-sm-0">
            <span className="footerTitle ml-lg-4">Contact Us</span>
            <Row className=" align-content-around robotoRegular footTex">
              <Col className="my-2 ml-lg-4" xs={12}>
                <a className="text-white footer-link" href="tel:(051) 8469501">
                  (051) 8469501
                </a>
              </Col>
              <Col className="my-2 ml-lg-4" xs={12}>
                <a href="mailto:contact@myinifinitybasket.com" className="text-white footer-link" disabled>
                  contact@myinifinitybasket.com
                </a>
              </Col>
            </Row>
          </Col>
          <Col xs={12} sm={6} md="3" lg={2} className="text-white mb-3 mt-xs-0">
            <span className="footerTitle">Policies & Info </span>
            <Row className="align-content-around robotoRegular justify-content-center footTex">
              <Col className="my-2  " xs={12}>
                <button onClick={() => history.push('/terms-and-condition')} className="text-white footer-link">
                  Terms and Conditions
                </button>
              </Col>
              <Col className="my-2 " xs={12}>
                <button type="button" onClick={() => history.push('/privacy')} className="text-white footer-link">
                  Privacy Policy
                </button>
              </Col>
            </Row>
          </Col>
          <Col xs="12" sm={6} md="3" lg={3} className="text-white pl-lg-4">
            <span className="footerTitle pl-lg-5">Quick Links</span>
            <Row className="align-content-around robotoRegular footTex pl-lg-5">
              {/* <Col className=" my-2 " xs="12">
                <button onClick={() => window.open('https://vendor.infinity.com/')} className="text-white footer-link">
                  Vendor Login
                </button>
              </Col> */}
              {/* <Col className="my-2" xs={12}>
                <button onClick={() => window.open('https://vendor.infinity.com/become-vendor')} className="text-white footer-link">
                  Vendor Sign up
                </button>
              </Col> */}
              {/* <Col className="my-2" xs={12}>
                <button
                  onClick={() => window.open('https://play.google.com/store/apps/details?id=apps.infinity.rider')}
                  className="text-white footer-link"
                >
                  Download Rider App
                </button>
              </Col> */}
              <Col className="my-2" xs={12}>
                <p className="text-white mt-0" style={{ fontSize: 12 }}>
                  Download App to Order
                </p>
              </Col>
              <Col className="mt-1 d-flex" style={{ gap: 8 }} xs={12}>
                <img
                  src="/assets/images/play-store.svg"
                  style={{ cursor: 'pointer' }}
                  width={100}
                  onClick={() => window.open('https://play.google.com/store/apps/details?id=apps.inifinitygrocery.user')}
                />
                <img
                  src="/assets/images/app-store.svg"
                  style={{ cursor: 'pointer' }}
                  width={100}
                  onClick={() => window.open('https://apps.apple.com/us/app/infinity-delivery/id1601214878')}
                />
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
      <Row className="py-3 mt-5 bg-app-green ">
        <Col>
          <Payment></Payment>
        </Col>
      </Row>
    </Container>
  );
}
