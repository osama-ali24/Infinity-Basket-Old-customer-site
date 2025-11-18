/* eslint-disable */
import React, { useState, useEffect, useContext } from 'react';
import { Form, Col, InputGroup, FormControl, Button } from 'react-bootstrap';
import { postRequest } from '../../apiClient';
import { resetPassword } from '../../globalConstant';
import { toast } from 'react-toastify';
import { useHistory } from 'react-router-dom';
import { AppContext } from '../../global';
import './reset-password.css';
export default function ResetPassword(props) {
  const history = useHistory();
  const { global, setGlobal } = useContext(AppContext);
  const [reseting, setResting] = useState(null);
  const [password, setPassword] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState(null);
  const [verificationCode, setVerificationCode] = useState(null);
  const [confirmPassword, setConfirmPassword] = useState(null);
  const handleSubmit = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (password !== confirmPassword) return toast('Password not matched', { className: 'themetoast' });

    setResting(true);
    // send code

    postRequest(resetPassword, {
      phoneNumber,
      verificationCode,
      userType: 'user',
      password: password,
    }).then((res) => {
      if (res.status === 200 && res.data.success) {
        setResting(false);
        toast(`${res.data.message}`, { className: 'themetoast' });
        history.push({
          pathname: '/register-login',
          state: { from: 'reset-pass' },
        });
      } else {
        setResting(false);
        toast(res.data.message, { className: 'themetoast' });
      }
    });
  };

  useEffect(() => {
    if (props.history.location.state) {
      setPhoneNumber(`+92${props.history.location.state.phoneNumber}`);
      setVerificationCode(props.history.location.state.verificationCode);
    }

    setGlobal({ ...global, showCart: false });
    return () => {
      setGlobal({ ...global, showCart: true });
    };
  }, []);
  return (
    <>
      <Form onSubmit={handleSubmit} className="pb-5 pt-5 mt-5 mb-5 ">
        <Form.Row className="justify-content-center ">
          <Col xs={12} sm="" md="7" lg={6} xl="3" className="newPassUi">
            <Form.Group controlId="formBasicEmail">
              <Form.Label>New Password</Form.Label>
              <Form.Control
                className="new-pass-in"
                type="password"
                placeholder="New password"
                onChange={(evt) => setPassword(evt.target.value)}
              />
            </Form.Group>

            <Form.Group controlId="formBasicEmail">
              <Form.Label>Re-enter New Password</Form.Label>
              <Form.Control
                className="new-pass-in"
                type="password"
                placeholder="Re-enter new password"
                onChange={(evt) => setConfirmPassword(evt.target.value)}
              />
            </Form.Group>
          </Col>
        </Form.Row>
        <Form.Row className="justify-content-center pb-5">
          <Col xs="12" md="6" lg="2" className="text-center mb-5">
            <Button type="submit" className="mt-2 mb-5 px-5 sendCode" disabled={phoneNumber === null}>
              {reseting ? 'Resting...' : ' Reset Password'}
            </Button>
          </Col>
        </Form.Row>
      </Form>
    </>
  );
}
