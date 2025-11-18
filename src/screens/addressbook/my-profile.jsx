/* eslint-disable */
import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { AppContext } from '../../global';
import { useHistory } from 'react-router-dom';
export default function MyProfile({ onEdit }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState();
  const history = useHistory();
  const { global, setGlobal } = useContext(AppContext);
  useEffect(() => {
    setFirstName(global?.user?.firstName);
    setLastName(global?.user?.lastName);
    setEmail(global?.user?.email);
    setPhoneNumber(global?.user?.phoneNumber);
  }, []);
  const handleProfileUpdate = () => {
    onEdit();
  };
  return (
    <>
      <Container fluid>
        <Row>
          {/* <Col sm="2" className="mt-5">
            <NavSide />
          </Col> */}
          <Col sm="12" className="text-left">
            <Row className="mt-5 ">
              <Col>
                <p className="title  pl-0 ">My Profile</p>
              </Col>
            </Row>

            <Row className="mt-1 ">
              <Col className="col-sm-12  ml-sm-5 ml-md-0" md="7" lg="5">
                <span className="lable">First Name</span>
                <br />
                <input
                  disabled
                  type="text"
                  name="FirstName"
                  value={firstName || global?.user?.firstName}
                  className="field"
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </Col>
              <Col xs="6"></Col>
              <Col className="col-sm-12 mt-3 mt-3 ml-sm-5 ml-md-0" md="7" lg="5">
                <span className="lable">Last Name</span>
                <br />
                <input
                  disabled
                  type="text"
                  name="country"
                  value={lastName || global?.user?.lastName}
                  className="field"
                  onChange={(e) => setLastName(e.target.value)}
                />
              </Col>
              <Col xs="6"></Col>
              <Col className="col-sm-8 mt-3 ml-sm-5 ml-md-0  mt-3" md="7" lg="5">
                <span className="lable">Email</span>
                <br />
                <input
                  disabled
                  type="text"
                  name="country"
                  value={email || global?.user?.email}
                  className="field email-profile"
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Col>
              <Col xs="6"></Col>
              <Col className="col-sm-8 mt-3 ml-sm-5 ml-md-0  mt-3" md="7" lg="5">
                <span className="lable">Phone Number</span>
                <br />
                <input
                  disabled
                  type="text"
                  name="country"
                  value={phoneNumber || global?.user?.phoneNumber}
                  className="field"
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
              </Col>
            </Row>
            <Row>
              <Col xs="12" md="5" lg="3" className="ml-sm-5 ml-md-0">
                <button className="addAddress " onClick={handleProfileUpdate}>
                  Edit Profile
                </button>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </>
  );
}
