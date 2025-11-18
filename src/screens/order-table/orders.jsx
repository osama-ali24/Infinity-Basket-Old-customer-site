/* eslint-disable */
import React, { useState, useEffect, useContext } from 'react';
import './orders.css';
import Sidebar from '../../components/sidebar';
import { Link, useHistory } from 'react-router-dom';
import { Container, Row, Col, Table, Breadcrumb, Tabs, Tab } from 'react-bootstrap';

import ActiveOrders from './activeOrders';
import PastOrders from './pastOrders';
import { AppContext } from '../../global';

export default function Order({ sel }) {
  const [key, setKey] = useState('active_order');
  const history = useHistory();
  const { global, setGlobal } = useContext(AppContext);
  useEffect(() => {
    setGlobal({ ...global, loading: false });
    if (sel) {
      if (sel === 'ao') {
        setKey('active_order');
      }
      if (sel === 'po') {
        setKey('past_order');
      } else {
        setKey('active_order');
      }
    }
  }, [sel]);
  return (
    <>
      <Container className="">
        <Row>
          <Col>
            <Breadcrumb>
              <Breadcrumb.Item onClick={() => history.push('/')}>Home</Breadcrumb.Item>
              <Breadcrumb.Item active>My Orders</Breadcrumb.Item>
            </Breadcrumb>
          </Col>
        </Row>
        <Row>
          <Col>
            <p className="my-order-text">My Orders</p>
          </Col>
        </Row>
        <Tabs
          id="controlled-tab-example"
          activeKey={key}
          onSelect={(k) => setKey(k)}
          variant="pills"
          unmountOnExit={true}
          mountOnEnter={true}
        >
          <Tab
            eventKey="active_order"
            title="Active Order"
            variant="pills"
            tabClassName={key === 'active_order' ? 'tabclsActive' : 'tabcls'}
          >
            <ActiveOrders sel={sel || 'sel'} />
          </Tab>
          <Tab eventKey="past_order" title="Past Order" tabClassName={key === 'past_order' ? 'tabclsActive' : 'tabcls'}>
            <PastOrders />
          </Tab>
        </Tabs>
      </Container>
    </>
  );
}
