import React, { useContext, useState } from 'react';
import { Container, Row, Col, Modal, Button } from 'react-bootstrap';
import Search from '../home/serch';
import { Link, useHistory } from 'react-router-dom';
import InputSearch from './input-group';
// import InputDd from './input-group-dd';
import { useLocation } from 'react-router-dom';
import InputGroupDd from './input-group-dd';
/* eslint-disable */
import { AppContext } from '../../global';

export default function CartInfo(props) {
  const { global, setGlobal } = useContext(AppContext);
  const handleSubmit = (value) => {};
  const loc = useLocation();
  const path = loc.pathname;
  const history = useHistory();
  const [isAlertModalVisible, setIsAlertModalVisible] = useState(false);

  const showHomeButton = () => {
    const toHomePath = ['/pickup-service', '/register-login'];
    const isHome = toHomePath.includes(path);
    return isHome;
  };
  const pathToCheck = ['/cookiepolicy', '/privacy', '/terms-and-condition', '/pickup-service', '/register-login'];
  const searchType = () => {
    if (path === '/') {
      return <Search />;
    }
    if (pathToCheck.includes(path)) {
      return null;
    }
    if (path === '/active-orders' || path === '/past-orders') {
      return <InputSearch handleSubmit={(value) => handleSubmit(value)} icon="/assets/images/ico_search_white.svg" ph="Search" />;
    } else {
      return <InputGroupDd />;
    }
  };

  const handleNavigation = () => {
    let cartItems = [...global.cart];
    if (showHomeButton()) {
      history.push('/');
      return;
    }
    if (cartItems.length) {
      setIsAlertModalVisible(true);
    } else {
      history.push('/find-store');
    }
  };

  const clearCartAndNavigate = () => {
    setGlobal({ ...global, cart: [], subTotal: 0 });
    handleModalClose();
    history.push('/find-store');
  };

  const handleModalClose = () => setIsAlertModalVisible(false);

  return (
    <Container fluid className="bgColor">
      <Modal show={isAlertModalVisible} onHide={handleModalClose}>
        {/* <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header> */}
        <Modal.Body>Changing store will remove items from your cart. Do you wish to proceed ?</Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => handleModalClose()}>
            Cancel
          </Button>
          <Button variant="primary" className="primary-bg" onClick={clearCartAndNavigate}>
            Proceed
          </Button>
        </Modal.Footer>
      </Modal>
      <Row className="justify-content-around align-items-center">
        {['/find-store'].includes(path) && (
          <Col style={{ height: 80, display: 'flex', alignItems: 'center' }}>
            <h1 style={{ margin: 0, fontWeight: 600, fontSize: 32 }}>Available Stores</h1>
          </Col>
        )}
        {!['/find-store', '/privacy', '/terms-and-condition'].includes(path) && (
          <Col xs="12" className="pl-md-5 mt-sm-2 mb-sm-3 mb-2 pt-sm text-center text-md-left" sm="4" md="4" lg="3">
            <Link to="/vendor">
              <img src="/assets/images/Afroqliq_web_logo_dark.png" alt="Infinity" color="#0c6d7f"></img>
            </Link>
          </Col>
        )}

        {/* <Col
          sm="12"
          xs="12"
          md="9"
          lg="auto"
          xl="4"
          className="align-self-center text-center mt-2 mb-2 mt-md-0 mb-md-0 ml-md-2 ml-sm-0 text-sm-center text-md-center order-sm-last order-md-0 justify-content-md-end  "
        >
          {searchType()}
        </Col> */}
        {['/cookiepolicy', '/privacy', '/terms-and-condition', '/find-store'].includes(path) ? null : (
          <>
            <Col
              sm="4"
              xs="6"
              md="6"
              lg="2"
              // className="align-self-center  pt-3  pt-sm-0 pl-sm-5 mt-md-2 mt-lg-0 d-flex justify-content-start justify-content-sm-center   justify-content-lg-end "
              // style={{ color: '#E89828' }}
            >
              {/* <Link to={showHomeButton() ? '/' : '/pickup-service'} style={{ color: '#E89828' }}>
                <button className=" pickupServiceBtn mb-2 mb-sm-0">
                  <span className="text-justify"> {showHomeButton() ? 'Home' : 'Delivery Service'} </span>
                </button>
              </Link> */}
              <Link onClick={handleNavigation} style={{ color: '#E89828' }}>
                <button className=" pickupServiceBtn mb-2 mb-sm-0">
                  <span className="text-justify"> {showHomeButton() ? 'Home' : 'Choose Location'} </span>
                </button>
              </Link>
            </Col>

            <Col
              xs="6"
              sm="4"
              md="6"
              lg="2"
              className="pt-sm-2  text-right pl-sm-0 pr-sm-4  mb-2 mb-sm-0 mb-md-0 pl-md-0 pr-4 pr-sm-0  mt-md-2 mt-lg-0 pt-md-0 d-flex align-items-center justify-content-md-center justify-content-end"
            >
              <Row>
                <Col xs="5" className="justify-content-start align-self-center ">
                  <span className="cartdiv  ml-md-0 ">
                    <Link to="/my-cart">
                      <img className="cartImage" src="/assets/images/shopping-cart.svg" alt="shoping cart"></img>
                    </Link>
                  </span>
                </Col>

                <Col>
                  <Link to="/my-cart">
                    <Row className="cartText">
                      <span style={{ color: 'black' }}>My cart</span>
                    </Row>
                    <Row className="cartPrice">
                      <span className="cartPrice">Rs.{global?.subTotal?.toFixed(2)}</span>
                      {global?.cart?.length ? <div className="cartCount ">{global?.cart?.length}</div> : null}
                    </Row>
                  </Link>
                </Col>
              </Row>
            </Col>
          </>
        )}
      </Row>
    </Container>
  );
}
