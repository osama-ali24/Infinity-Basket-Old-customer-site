/* eslint-disable */
import React, { useState, useContext, useEffect } from 'react';
import { Form, Button, Row, Container, Col } from 'react-bootstrap';
import { postRequest } from '../apiClient';
import { logIn } from '../globalConstant';
import { AppContext } from '../global';
import { toast } from 'react-toastify';
import FacebookLogin from 'react-facebook-login';
import { useHistory, Link, Redirect } from 'react-router-dom';
import socketIOClient from 'socket.io-client';

export default function Register() {
  const [validated, setValidated] = useState(false);
  const { global, setGlobal, socketConnection, socket } = useContext(AppContext);

  const history = useHistory();
  const [from, setFrom] = useState('');
  useEffect(() => {
    if (history?.location?.state) {
      const { from } = history?.location?.state;
      setFrom(from);
    }
  }, []);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const responseFacebook = (response) => {
    console.log(response);
  };

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    event.preventDefault();

    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }
    setValidated(true);

    if (form.checkValidity() === true) {
      setGlobal({ ...global, loading: true });
      let params = {
        email,
        password,
        userType: 'user',
        deviceType: 'web',
      };

      postRequest(logIn, params).then((res) => {
        setGlobal({ ...global, loading: false });
        if (res.data.success) {
          setGlobal({ ...global, user: res.data.data, isAuthenticated: true });
          socketConnection();

          if (from) {
            if (from === 'reset-pass') history.push('/');
            if (from === 'back-to-login') history.push('/');
          } else history.goBack();

          toast(res.data.message, {
            className: 'themetoast',
          });
        } else {
          setGlobal({ ...global, loading: false });
          toast(res.data.message, {
            className: 'themetoast',
          });
        }
      });
    }
  };
  const handleChange = (evt) => {
    evt.preventDefault();
    const { name, value } = evt.target;
    if (name == 'email') setEmail(value);
    if (name == 'password') setPassword(value);
  };
  return (
    <>
      <Container>
        <Row>
          <Col xs="12" className="ml-md-3">
            <p className="sigin-text d-flex justify-content-center justify-content-md-start ">Sign In</p>
          </Col>

          <Col xs="12" className="mt-2 ml-md-3">
            <p className="signin-wel d-flex justify-content-center justify-content-md-start">Welcome back! Sign in to your Account</p>{' '}
          </Col>
        </Row>

        <Form noValidate validated={validated} onSubmit={handleSubmit}>
          <Form.Group controlId="formBasicEmail" className="mx-md-3">
            <Form.Label className="labelReg">Email Address</Form.Label>
            <Form.Control required type="email" className="input" placeholder="Email Address" name="email" onChange={handleChange} />
            <Form.Control.Feedback type="invalid">Email required.</Form.Control.Feedback>
          </Form.Group>
          <Form.Group controlId="password" className="mx-md-3">
            <Form.Label className="labelReg">Password</Form.Label>
            <Form.Control required type="password" className="input" placeholder="Password" name="password" onChange={handleChange} />
            <Form.Control.Feedback type="invalid">Password required.</Form.Control.Feedback>
          </Form.Group>
          <Link to="forgot-password">
            <p className="forgot-pass">Forgot Password</p>
          </Link>
          <Button className="m-md-2 btns" type="submit">
            <span className="login-text">Login</span>
          </Button>

          {/* <FacebookLogin
          appId="281456143136841"
          autoLoad={true}
          fields="name,email,picture"
          // onClick={componentClicked}
          callback={responseFacebook} />, */}
        </Form>
      </Container>
    </>
  );
}
