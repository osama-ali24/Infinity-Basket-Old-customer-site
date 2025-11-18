/* eslint-disable */
import React from 'react';
import { Row, Col, Container } from 'react-bootstrap';
import moment from 'moment';

export default function payment() {
  return (
    <Container>
      <Row className="paydiv">
        <Col xs="12" md="12" className="cr">
          {/* Copyright © {moment().format('yyyy')} infinity */}
          ©Copyright@myinifinitybasket All rights reserved.
        </Col>
      </Row>
    </Container>
  );
}
