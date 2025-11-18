/* eslint-disable */
import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { postRequest } from '../../apiClient';
import { updateProfile } from '../../globalConstant';
import { toast } from 'react-toastify';
import { AppContext } from '../../global';
import { useHistory } from 'react-router-dom';

export default function ProfileEdit({ onUpdate }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState();
  const history = useHistory();
  const { global, setGlobal } = useContext(AppContext);
  useEffect(() => {
    setFirstName(global?.user?.firstName);
    setLastName(global?.user?.lastName);
    setPhoneNumber(global?.user?.phoneNumber);
  }, []);
  const handleProfileUpdate = () => {
    setGlobal({ ...global, loading: true });
    const params = {
      firstName,
      lastName,
      phoneNumber,
    };
    postRequest(updateProfile, params)
      .then((res) => {
        if (res?.data?.success) {
          setGlobal({ ...global, loading: false, user: res?.data?.data });
          toast(res.data.message, {
            className: 'themetoast',
          });
          onUpdate();
        
        }
        if (!res?.data?.success) {
          toast(res?.data?.message || 'Failed to update Profile', {
            className: 'themetoast',
          });
          setGlobal({ ...global, loading: false });
        }
      })
      .catch((err) => {
        setGlobal({ ...global, loading: false });
        toast('Failed to update Profile', {
          className: 'themetoast',
        });
        console.log(err);
      });
  };
  return (
    <>
      <Container fluid>
        <Row>
          {/* <Col sm="2" className="mt-5">
            <NavSide />
          </Col> */}
          <Col sm="9" md="12" lg="9" className="text-left">
            <Row className="mt-5">
              <Col>
                <p className="title">My Profile</p>
              </Col>
            </Row>

            <Row>
              <Col xs="12" sm="8" lg="6">
                <span className="lable">First Name</span>
                <br />
                <input type="text" name="FirstName" value={firstName} className="field" onChange={(e) => setFirstName(e.target.value)} />
              </Col>
              <Col x="6"></Col>

              <Col xs="12" sm="8" lg="6">
                <span className="lable">Last Name</span>
                <br />
                <input type="text" name="country" value={lastName} className="field" onChange={(e) => setLastName(e.target.value)} />
              </Col>
              <Col x="6"></Col>
              <Col xs="12" sm="8" lg="6">
                <span className="lable">Phone Number</span>
                <br />
                <input type="text" name="country" value={phoneNumber} className="field" onChange={(e) => setPhoneNumber(e.target.value)} />
              </Col>
              <Col x="6"></Col>
            </Row>
            <Row className="justify-content-between">
              <Col xs="6" sm="4" lg="3">
                <button className="addAddress" onClick={handleProfileUpdate}>
                  Save changes
                </button>
              </Col>
              <Col>
                <button className="can" onClick={() => onUpdate()}>
                  Cancel
                </button>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </>
  );
}
