/* eslint-disable */
import React, { useContext, useRef, useState } from 'react';
import { AppContext } from '../global';
import { Button, Col, Container, Form, InputGroup, Modal, Row } from 'react-bootstrap';
import { postRequest } from '../apiClient';
import { logIn, resendCode, userSignUp, verification } from '../globalConstant';
import { toast } from 'react-toastify';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { useHistory } from 'react-router-dom';

const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

const schema = Yup.object({
  firstName: Yup.string()
    .matches(/^[A-Za-z ]*$/, 'Please enter valid name')
    .min(3, 'Too short')
    .max(12, 'First name must be at most 12 characters')
    .required('First name required'),
  lastName: Yup.string()
    .matches(/^[A-Za-z ]*$/, 'Please enter valid name')
    .min(2, 'Too short')
    .max(12, 'Last name must be at most 12 characters')
    .nullable()
    .notRequired(),
  email: Yup.string().email('Invalid Email').required('Email required'),
  phoneNumber: Yup.string()
    .required('phone number is required')
    .matches(phoneRegExp, 'Phone number is not valid')
    .min(10, 'to short')
    .max(10, 'to long'),
  password: Yup.string().min(8, 'Too short').max(30, 'Password must be at most 30 characters').required('Password required'),
});
const openLink = (link) => {
  window.open(link);
};

export default function Login() {
  const { global, setGlobal, socketConnection } = useContext(AppContext);
  const history = useHistory();
  const [validated, setValidated] = useState(false);
  const [firstName, setFirstName] = useState();
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [modalShow, setModalShow] = React.useState(false);

  const formRef = useRef();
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

  const handleSubmit = (event) => {
    const form = event.currentTarget;
    event.preventDefault();

    if (form.checkValidity() === false) {
      event.preventDefault();
      event.stopPropagation();
    }
    setValidated(true);
  };
  const verifyCode = () => {
    setCode({
      one: '',
      two: '',
      three: '',
      four: '',
    });
    let params = {
      email: formRef.current.values.email,
      password: formRef.current.values.password,
      userType: 'user',
      deviceType: 'web',
      verificationCode: +`${code.one}${code.two}${code.three}${code.four}`,
    };

    postRequest(verification, params).then((res) => {
      if (res.data.success) {
        // toast(res.data.message, {
        //   className: 'themetoast',
        // });
        login();
        setCode({
          one: '',
          two: '',
          three: '',
          four: '',
        });
      } else {
        setCode({
          one: '',
          two: '',
          three: '',
          four: '',
        });

        setModalShow(false);
        // formRef.current.resetForm();

        // toast(res.data.message, {
        //   className: 'themetoast',
        // });
      }
    });
  };
  const handleChange = (evt) => {
    evt.preventDefault();
    const { name, value } = evt.target;
    if (name === 'firstName') setFirstName(value);
    if (name === 'lastName') setLastName(value);
    if (name === 'phoneNumber') setPhoneNumber(value);
    if (name === 'email') setEmail(value);
    if (name === 'password') setPassword(value);
  };

  const resendVerificationCode = () => {
    let params = {
      phoneNumber: `+92${formRef.current.values.phoneNumber}`,
      email: formRef.current.values.email,
      actionType: 1,
      userType: 'user',
    };

    postRequest(resendCode, params).then((res) => {
      setGlobal({ ...global, loading: false });
      if (res.data.success) {
        setGlobal({ ...global, loading: false });
        codeInput1.current.focus();
      } else {
        setGlobal({ ...global, loading: false });

        toast(res.data.message, {
          className: 'themetoast',
        });
      }
    });
  };
  const login = () => {
    let params = {
      email: formRef.current.values.email,
      password: formRef.current.values.password,
      userType: 'user',
      deviceType: 'web',
    };

    postRequest(logIn, params).then((res) => {
      setGlobal({ ...global, loading: false });
      if (res.data.success) {
        setGlobal({ ...global, user: res.data.data, isAuthenticated: true });
        socketConnection();

        history.push('/');
      } else {
        setGlobal({ ...global, loading: false });
        toast(res.data.message, {
          className: 'themetoast',
        });
      }
    });
  };
  return (
    <>
      <Container>
        <Row>
          <Col xs="12" className="ml-md-0">
            <p className="sigin-text d-flex justify-content-center justify-content-md-start">Create Account</p>
          </Col>

          <Col xs="12" className="mt-2 ml-md-0">
            <p className="signin-wel d-flex justify-content-center justify-content-md-start">
              Fill in your details below to create your infinity Account
            </p>{' '}
          </Col>
        </Row>
        <Formik
          innerRef={formRef}
          validationSchema={schema}
          onSubmit={(values) => {
            setGlobal({ ...global, loading: true });
            let params = {
              firstName: values.firstName,
              lastName: values.lastName,
              phoneNumber: `+92${values.phoneNumber}`,
              email: values.email,
              password: values.password,
              userType: 'user',
            };

            postRequest(userSignUp, params).then((res) => {
              setGlobal({ ...global, loading: false });
              if (res.data.success) {
                setGlobal({ ...global, loading: false });

                // toast(res.data.message + ' ' + res.data.data.verificationCode, {
                //   className: 'themetoast',
                // });
                setModalShow(true);
                codeInput1.current.focus();
              } else {
                setGlobal({ ...global, loading: false });

                toast(res.data.message, {
                  className: 'themetoast',
                });
              }
            });
          }}
          initialValues={{
            firstName: '',
            lastName: '',
            phoneNumber: '',
            email: '',
            password: '',
          }}
        >
          {({ handleSubmit, handleChange, handleBlur, values, touched, isValid, errors, getFieldProps }) => {
            return (
              <Form noValidate validated={validated} onSubmit={handleSubmit}>
                <Form.Group controlId="firstName" className="mx-md-0">
                  <Form.Label className="labelReg">First Name</Form.Label>
                  <Form.Control
                    required
                    type="firstName"
                    className="text_transform_capatalize input"
                    placeholder="First Name"
                    name="firstName"
                    value={values.firstName}
                    onChange={handleChange}
                    isValid={touched.firstName && !errors.firstName}
                    isInvalid={touched.firstName && errors.firstName}
                    maxLength={'50'}
                  />
                  <Form.Control.Feedback type="invalid">{errors.firstName}</Form.Control.Feedback>
                </Form.Group>
                <Form.Group controlId="lastName" className="mx-md-0">
                  <Form.Label className="labelReg">Last Name</Form.Label>
                  <Form.Control
                    type="lastName"
                    className="text_transform_capatalize input"
                    placeholder="Last Name"
                    name="lastName"
                    value={values.lastName}
                    onChange={handleChange}
                    isValid={touched.lastName && !errors.lastName}
                    isInvalid={touched.lastName && errors.lastName}
                    maxLength={'50'}
                  />
                  {/* <Form.Control.Feedback type="invalid">{errors.lastName}</Form.Control.Feedback> */}
                </Form.Group>

                <Form.Group controlId="phoneNumber" className="mx-md-0">
                  <Form.Label className="labelReg">Phone Number</Form.Label>
                  <InputGroup style={{ width: '100%' }}>
                    <InputGroup.Prepend>
                      <InputGroup.Text id="phoneNumber" className="prepen">
                        +92
                      </InputGroup.Text>
                    </InputGroup.Prepend>
                    <Form.Control
                      isInvalid={touched.phoneNumber && Boolean(errors.phoneNumber)}
                      type="number"
                      className="inputField"
                      name="phoneNumber"
                      placeholder="Enter your phone Number"
                      value={values.phoneNumber}
                      onChange={(e) => {
                        if (e.target.value.length <= 10) {
                          handleChange(e);
                        }
                      }}
                      onBlur={handleBlur}
                      isValid={touched.phoneNumber && !errors.phoneNumber}

                      // {...getFieldProps('phoneNumber')}
                    />
                    <Form.Control.Feedback type="invalid">{errors.phoneNumber}</Form.Control.Feedback>
                  </InputGroup>
                </Form.Group>

                <Form.Group controlId="formBasicEmail" className="mx-md-0">
                  <Form.Label className="labelReg">Email address</Form.Label>
                  <Form.Control
                    required
                    type="email"
                    className="input"
                    placeholder="Email Address"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    isValid={touched.email && !errors.email}
                    isInvalid={touched.email && errors.email}
                  />
                  <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                </Form.Group>

                <Form.Group controlId="formBasicPassword" className="mx-md-0">
                  <Form.Label className="labelReg">Password</Form.Label>
                  <Form.Control
                    required
                    className="input"
                    type="password"
                    placeholder="Password"
                    name="password"
                    value={values.password}
                    onChange={handleChange}
                    isValid={touched.password && !errors.password}
                    isInvalid={touched.password && errors.password}
                  />
                  <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                </Form.Group>
                <span className="terms">
                  By signing up you agree to our{' '}
                  <a onClick={() => history.push('/terms-and-condition')} className="spe">
                    Term's {'&'} Conditions{' '}
                  </a>{' '}
                  and{' '}
                  <a onClick={() => history.push('/privacy')} className="spe">
                    Privacy Service
                  </a>
                </span>
                {/* <p className="terms">
                  By sigining up you agree to our
                  <span className="spe pr-0" type="button" onClick={() => openLink('https://infinity.com/terms&conditions.html')}>
                   Term's & Conditons
                  </span>
                  and
                  <span className="spe pl-0 ml-0 ml-xl-1" type="button" onClick={() => openLink('https://infinity.com/privacy.html')}>
                    <span style={{ paddingLeft: '0px', marginLeft: '0px' }}>privacy Service</span>
                  </span>
                </p> */}
                <div className="mt-3">
                  <Button className="m-md-2   ml-md-3 btns " type="submit">
                    <span className="login-text ">Register</span>
                  </Button>
                </div>
              </Form>
            );
          }}
        </Formik>

        <Modal
          show={modalShow}
          onHide={() => {
            setCode({
              one: '',
              two: '',
              three: '',
              four: '',
            });
            setModalShow(false);
          }}
          // size="md"
          dialogClassName="modal-90w"
          aria-labelledby="contained-modal-title-vcenter"
          centered={true}

          // centered
        >
          <Modal.Header closeButton>
            <Modal.Title id="contained-modal-title-vcenter">
              <span className="verText">We have sent verification code via SMS and Email</span>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form className="d-flex justify-content-center mt-4">
              <input
                ref={codeInput1}
                autoFocus
                className="code-input"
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
            <div
              onClick={() => resendVerificationCode()}
              style={{
                marginTop: '2rem',
                textAlign: 'center',
                textDecoration: 'underline',
                cursor: 'pointer',
              }}
              className="text-secondary"
            >
              Resend Code
            </div>
          </Modal.Body>
          <Modal.Footer className="justify-content-center">
            <Button className="primary-bg" onClick={() => verifyCode()}>
              Submit
            </Button>
            <Button
              className="primary-bg"
              onClick={() => {
                setCode({
                  one: '',
                  two: '',
                  three: '',
                  four: '',
                });
                setModalShow(false);
              }}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </>
  );
}
