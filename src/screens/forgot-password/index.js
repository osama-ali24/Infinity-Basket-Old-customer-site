/* eslint-disable */
import React, { useState, useRef, useEffect, useContext } from 'react';
import { AppContext } from '../../global';
import './sendcode.css';
import { Form, InputGroup, FormControl, Button, Col, Modal, Container, Row } from 'react-bootstrap';
import { sendPasswordResetCode, confirmPassResestCode } from '../../globalConstant';
import { postRequest } from '../../apiClient';
import { toast } from 'react-toastify';
import { useHistory, Link } from 'react-router-dom';
export default function ForgotPassword() {
  const { global, setGlobal } = useContext(AppContext);
  const history = useHistory();
  const [sending, setSending] = useState(null);
  const [verifying, setVerifying] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState(null);
  const [modalShow, setModalShow] = React.useState(false);
  const [code, setCode] = useState({
    one: '',
    two: '',
    three: '',
    four: '',
  });
  const codeInput1 = useRef(null);
  const codeInput2 = useRef(null);
  const codeInput3 = useRef(null);
  const codeInput4 = useRef(null);
  const verifyCode = () => {
    setVerifying(true);

    let params = {
      verificationCode: +`${code.one}${code.two}${code.three}${code.four}`,
      phoneNumber: `+92${phoneNumber}`,
      userType: 'user',
    };
    setCode({
      one: '',
      two: '',
      three: '',
      four: '',
    });
    postRequest(confirmPassResestCode, params).then((res) => {
      if (res.status === 200 && res.data.success) {
        setVerifying(false);
        setModalShow(false);
        setCode({ one: '', two: '', three: '', four: '' });
        toast(res.data.message, { className: 'themetoast' });

        history.push({
          pathname: '/reset-password',
          state: {
            phoneNumber,
            verificationCode: +`${code.one}${code.two}${code.three}${code.four}`,
          },
        });
      } else {
        setVerifying(false);
        toast(res.data.message, { className: 'themetoast' });
      }
    });
  };
  useEffect(() => {
    setGlobal({ ...global, showCart: false });
    return () => {
      setGlobal({ ...global, showCart: true });
    };
  }, []);
  const handleSubmit = (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (!phoneNumber)
      return toast('Enter Phone Number', {
        className: 'themetoast',
      });
    setSending(true);
    // send code

    let params = {
      phoneNumber: `+92${phoneNumber}`,
      userType: 'user',
      actionType: 2,
    };

    postRequest(sendPasswordResetCode, params).then((res) => {
      if (res.status === 200 && res.data.success) {
        setSending(false);
        toast(`${res.data.message} ${res.data.data.verificationCode}`, {
          className: 'themetoast',
        });
        setModalShow(true);
        codeInput1.current.focus();
      } else {
        setSending(false);
        toast(res.data.message, {
          className: 'themetoast',
        });
      }
    });
  };
  return (
    <>
      <Container>
        <Row className="justify-content-center ">
          <Col xs="12" md="6">
            <Form onSubmit={handleSubmit} className="pb-5 pt-5 mt-5 mb-5 sendCodeCon ">
              <span className="text-center titlesc  pr-3">Enter mobile number</span>
              <span className="text-center label">associated with your account to log in</span>
              {/* <apan className="text-center label">With Your Account To Login</apan> */}
              <Form.Row className="justify-content-center mt-5 pt-5">
                <Col xs={12} md="12" lg={9}>
                  <Form.Label htmlFor="inlineFormInputGroupUsername2" srOnly>
                    phoneNumber
                  </Form.Label>
                  <InputGroup className="mb-2 mr-sm-2">
                    <InputGroup.Prepend>
                      <InputGroup.Text className="phoneNumberAppend">+92</InputGroup.Text>
                    </InputGroup.Prepend>
                    <FormControl
                      className="phoneNumber"
                      id="inlineFormInputGroupUsername2"
                      placeholder="Enter your phone number"
                      type="number"
                      value={phoneNumber && phoneNumber.replace(/^0+/, '')}
                      onChange={(event) => {
                        let val = event.target.value;
                        const valu = val.replace(/^0+/, '');

                        setPhoneNumber(valu);
                      }}
                    />
                  </InputGroup>
                </Col>
              </Form.Row>
              <Form.Row className="justify-content-center pb-5">
                <Col xs="12" lg="12" className="text-center ">
                  <Button type="submit" className="mt-2 mb-5 px-5 sendCode">
                    {sending ? 'Sending...' : ' Send Code'}
                  </Button>
                </Col>
                <Link
                  className="btl"
                  to={{
                    pathname: '/register-login',
                    state: { from: 'back-to-login' },
                  }}
                >
                  Back to login
                </Link>
              </Form.Row>
            </Form>
          </Col>
        </Row>
      </Container>

      <Modal show={modalShow} onHide={() => setModalShow(false)} size="sm" aria-labelledby="contained-modal-title-vcenter" centered={true}>
        <Modal.Header closeButton>
          <Modal.Title id="contained-modal-title-vcenter">Verification Code</Modal.Title>
        </Modal.Header>
        <Modal.Body className="d-flex justify-content-center">
          <Form className="d-flex justify-content-center">
            <input
              ref={codeInput1}
              autoFocus
              className="code-input ml-sm-3"
              minLength="1"
              maxLength="1"
              value={code.one}
              onChange={(e) => {
                setCode({ ...code, one: e.target.value });
                codeInput2.current.focus();
              }}
            />
            <input
              ref={codeInput2}
              className="code-input"
              minLength="1"
              maxLength="1"
              value={code.two}
              onChange={(e) => {
                setCode({ ...code, two: e.target.value });
                codeInput3.current.focus();
              }}
            />
            <input
              ref={codeInput3}
              className="code-input"
              minLength="1"
              maxLength="1"
              value={code.three}
              onChange={(e) => {
                setCode({ ...code, three: e.target.value });
                codeInput4.current.focus();
              }}
            />
            <input
              ref={codeInput4}
              className="code-input"
              minLength="1"
              maxLength="1"
              value={code.four}
              onChange={(e) => setCode({ ...code, four: e.target.value })}
            />
          </Form>
        </Modal.Body>
        <Modal.Footer className="justify-content-center">
          <Button className="primary-bg" onClick={() => verifyCode()}>
            {verifying ? 'verifying...' : 'Submit'}
          </Button>
          <Button className="primary-bg" onClick={() => setModalShow(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
