/* eslint-disable */
import React, { useState, useEffect } from 'react';
import { Container, Nav, Col, Row } from 'react-bootstrap';
import { Link, Redirect, useHistory } from 'react-router-dom';
import Profile from './my-profile';
import NewAddress from './address';
import AddressBook from './showAddress';
import UpdateProfile from './profile-edit';
import './address.css';
import EditAddress from './edit-address';
import Payment from '../Payment/payment';
import Orders from '../../screens/order-table/orders';
export default function ProfileNav() {
  const history = useHistory();
  const [sel, setSel] = useState('mp');
  const [address, setAddress] = useState('');
  useEffect(() => {
    const { location } = history;
    if (location) {
      if (location?.state) {
        const { state } = location;
        setSel(state?.goto);
      }
    }
  }, []);
  const toShow = () => {
    if (sel === 'mp') return <Profile onEdit={() => setSel('pu')} />;
    if (sel === 'pu') return <UpdateProfile onUpdate={() => setSel('mp')} />;
    if (sel === 'ab')
      return (
        <AddressBook
          onchng={() => setSel('na')}
          onEdit={(add) => {
            setSel('ea');
            setAddress(add);
          }}
        />
      );
    if (sel === 'pay') return <Payment sel="profile" onback={() => setSel('pay')} />;
    if (sel === 'ea') return <EditAddress address={address} onBack={() => setSel('ab')} />;
    if (sel === 'na') return <NewAddress onback={() => setSel('ab')} />;
    if (sel === 'ao') return <Orders sel={sel} />;
    if (sel === 'po') return <Orders sel={sel} />;
  };
  return (
    <Container fluid>
      <Row className="justify-content-center">
        <Col sm="3">
          <Row className="mt-md-5 pt-md-5 pt-2">
            <Col>
              <Nav defaultActiveKey="/home" className="flex-column">
                <Nav.Link disabled className="ma" href="/home">
                  Manage Account
                </Nav.Link>
                <Nav.Link
                  id="pp"
                  className={(sel === 'mp') | (sel === 'pu') ? 'act pt-3' : 'pt-3'}
                  eventKey="link-1 lab"
                  onClick={() => setSel('mp')}
                >
                  My Profile
                </Nav.Link>

                <Nav.Link
                  id="pp"
                  className={sel === 'ab' || sel === 'ea' || sel === 'na' ? 'act pt-3' : 'pt-3'}
                  eventKey="link-2"
                  onClick={() => setSel('ab')}
                >
                  Address Book
                </Nav.Link>

                {/* <Nav.Link id="pp" eventKey="link-2" className={sel === 'pay' ? 'act pt-3' : 'pt-3'} onClick={() => setSel('pay')}>
                  Payment Options
                </Nav.Link> */}
              </Nav>
            </Col>
          </Row>

          {/* <Row className="mt-4">
            <Col>
              <Nav defaultActiveKey="/home" className="flex-column">
                <Nav.Link id="pp" disabled className="ma" href="/home">
                  My Orders
                </Nav.Link>
                <Nav.Link
                  id="pp"
                  onClick={() => {
                    setSel("ao");
                  }}
                  eventKey="link-1"
                  className="pt-3"
                >
                  Active Orders
                </Nav.Link>
                <Nav.Link
                  onClick={() => {
                    setSel("po");
                  }}
                  eventKey="link-2"
                >
                  Past Orders
                </Nav.Link>
              </Nav>
            </Col>
          </Row> */}
        </Col>

        <Col xs="12" sm="9" className="pl-0 ml-0">
          {toShow()}
        </Col>
      </Row>
    </Container>
  );
}
