/* eslint-disable */
import React, { useEffect, useContext } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import Login from '../../components/login';
import Register from '../../components/register';
import './register-login.css';
import { AppContext } from '../../global';
import SideBar from '../../components/sidebar';
import { useHistory, Redirect } from 'react-router-dom';
import { useState } from 'react';
export default function Registerlogin() {
  const { global, setGlobal, establishConnection } = useContext(AppContext);

  if (global?.user?.id) {
  
    return <Redirect to="/"> </Redirect>;
  }
  return (
    <>
      <Container className="my-5">
        {/* <Row>
          <Col xs="12" sm="6" lg="4">
            <SideBar />
          </Col>
          <Col xs="12" className="mt-2 mb-4">
            <p className="path-cat">Home/Categories/Groceries</p>
          </Col> 
        </Row>*/}
        <Row>
          <Col xs="12" sm="12" md="6">
            <Login />
          </Col>
          <Col xs="12" sm="12" md="1" className="mt-2">
            <div style={{ height: '100%' }}>
              <div className="text-center ml-sm-4 vl">
                <span className="vl-ct">OR</span>
              </div>
            </div>
          </Col>
          <Col xs="12" sm="12" md="5" className="mt-3 mt-md-0 ">
            <Register />
          </Col>
        </Row>
      </Container>
    </>
  );
}
