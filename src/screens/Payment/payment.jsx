/* eslint-disable */
import React, { useEffect, useContext, useState } from 'react';
import { getRequest, postRequest } from '../../apiClient';
import { loadStripe } from '@stripe/stripe-js';
import './payment.css';
import { AppContext } from '../../global';
import {
  CardElement,
  Elements,
  useStripe,
  useElements,
  CardNumberElement,
  CardExpiryElement,
  CardCvcElement,
} from '@stripe/react-stripe-js';
import { Container, Row, Col } from 'react-bootstrap';
import { useHistory } from 'react-router-dom';
import { toast } from 'react-toastify';
import { addCard, clientSecret, getCards, defaultCard, deleteCard } from '../../globalConstant';
import { AiFillDelete } from 'react-icons/ai';

const CheckoutForm = (prop) => {
  const [cards, setCards] = useState([]);
  const [selectedCard, setSelectedCard] = useState('');
  const { global, setGlobal, setInitialGlobalValues } = useContext(AppContext);
  const history = useHistory();
  const [postCode, setPostCode] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const stripe = useStripe();
  const elements = useElements();
  const [clientId, setClientId] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'billing-address') {
      setBillingAddress(value);
    }
    if (name === 'post-code') {
      setPostCode(value);
    }
  };
  const handleget = () => {
    getRequest(getCards)
      .then((res) => {
        if (res?.data?.success) {
          setCards([]);
          setCards(res.data.data.customer.cards);
        }
        if (res?.status == 401) {
          // history.replace('/');
          toast(res?.data?.message || res?.err?.message, {
            className: 'themetoast',
          });

          setInitialGlobalValues();
          window.location.href = '/register-login';
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const [isFluid, setIsFluid] = useState(false);
  // useEffect(() => {
  //   setGlobal({ ...global, selectedCard: selectedCard });
  // }, [selectedCard]);

  useEffect(() => {
    setGlobal({ ...global, loading: false });
    console.log(history);
    handleget();
    getClientId();
    if (history.location.pathname === '/manage-profile') {
      setIsFluid(true);
    }
  }, []);

  const getClientId = () => {
    getRequest(clientSecret)
      .then((res) => {
        if (res.status === 200 && res.data.success) {
          setClientId(res.data.data.clientSecret);
        }
        if (res.status === 200 && res.data.success === 0) {
          toast(res.data.message, {
            className: 'themetoast',
          });
        }
        if (res?.status == 401) {
          // history.replace('/');
          toast(res?.data?.message || res?.err?.message, {
            className: 'themetoast',
          });

          setInitialGlobalValues();
          window.location.href = '/register-login';
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setGlobal({ ...global, loading: true });
    const card = elements.getElement(CardNumberElement);
    const paymentResult = await stripe.confirmCardSetup(clientId, {
      payment_method: {
        card: elements.getElement(CardNumberElement),
        billing_details: {
          name: global?.user?.firstName + ' ' + global?.user?.lastName,
        },
      },
    });

    if (paymentResult?.error)
      toast(paymentResult?.error?.message, {
        className: 'themetoast',
      });

    switch (paymentResult?.setupIntent?.status) {
      case 'succeeded':
        const params = {
          paymentMethodID: paymentResult.setupIntent.payment_method,
        };
        postRequest(addCard, params)
          .then((res) => {
            setGlobal({ ...global, loading: false });
            if (res.status === 200 && res.data.success) {
              setGlobal({ ...global, loading: false });
              toast('Card Added', {
                className: 'themetoast',
              });

              getClientId();
              setCards([]);
              handleget();
              // setCards(res?.data?.data?.customer?.cards);
              // history.push("/pickup-service");
            }
            if (res.status === 401 && res.data.success === 0) {
              setGlobal({ ...global, loading: false });
            }
          })
          .catch((err) => {
            toast('card failed to add.', {
              className: 'themetoast',
            });
            setGlobal({ ...global, loading: false });
            console.log(err);
          });
        break;

      default:
        break;
    }
    setGlobal({ ...global, loading: false });

    // const result = await stripe.createToken(card, {
    //   postCode: { postCode },
    //   billing_address: { BillingAddress },
    // });
    // if (result.error) {
    //   setGlobal({ ...global, loading: false });

    // } else {
    //   setGlobal({ ...global, loading: true });
    //   postRequest('stripe/user/card/add', {
    //     token: result.token.id,
    //   })
    //     .then((res) => {
    //       setGlobal({ ...global, loading: false });
    //       if (res.status === 200 && res.data.success) {
    //         // setGlobal({ ...global, loading: false });
    //         // toast("Card Added");
    //         if (history.location.pathname === '/manage-profile') {
    //           setCards(res?.data?.data?.customer?.cards);
    //           return;
    //         }
    //         setCards(res?.data?.data?.customer?.cards);
    //         // history.push("/pickup-service");
    //       }
    //       if (res.status === 401 && res.data.success === 0) {
    //         history.push('/register-login');
    //       } else {
    //         // setGlobal({ ...global, loading: false });
    //         toast(res.data.message, {
    //           className: 'themetoast',
    //         });
    //       }
    //     })
    //     .catch((err) => {
    //       toast('card failed to add.', {
    //         className: 'themetoast',
    //       });
    //       setGlobal({ ...global, loading: false });
    //       console.log(err);
    //     });
    // }
  };

  const handleCardSelect = (e, id, cardId) => {
    setSelectedCard(id);
    setGlobal({ ...global, selectedCard: id, loading: true });

    const params = {
      cardId: cardId,
    };
    postRequest(defaultCard, params)
      .then((res) => {
        setGlobal({ ...global, loading: false });
        if (res.status === 200 && res.data.success) {
          toast(res.data.message, {
            className: 'themetoast',
          });
          handleget();
        }
        if (res.status === 401 && res.data.success === 0) {
          toast(res.data.message, {
            className: 'themetoast',
          });
        }
      })
      .catch((err) => {
        setGlobal({ ...global, loading: false });
        toast('Failed ', {
          className: 'themetoast',
        });

        console.log(err);
      });

    if (history.location.pathname === '/manage-profile') {
      prop.onback();
      return;
    }
    if (history.location.state === undefined) {
      return;
    }
    history.push({
      pathname: '/pickup-service',
      state: { tempBack: history?.location?.state, fromPay: true },
    });
  };
  const cardDelete = (cardId) => {
    setGlobal({ ...global, loading: true });
    const params = {
      cardId: cardId,
    };
    postRequest(deleteCard, params)
      .then((res) => {
        setGlobal({ ...global, loading: false });
        if (res.status === 200 && res.data.success) {
          toast(res.data.message, {
            className: 'themetoast',
          });

          handleget();
        }
        if (res.status === 400 && res.data.success === 0) {
          toast(res.data.message, {
            className: 'themetoast',
          });
        }
        if (res.status === 400 && res.data.success === 0) {
          toast(res.data.message, {
            className: 'themetoast',
          });
        }
      })
      .catch((err) => {
        toast('Failed ', {
          className: 'themetoast',
        });

        console.log(err);
      });
  };
  return (
    <form onSubmit={handleSubmit}>
      <Container fluid={isFluid}>
        <Row>
          <Col className="col-md-10" xs="12">
            <Row className="mt-4">
              <Col>
                <p className="title pl-0">Payment Information</p>
              </Col>
            </Row>
          </Col>

          <Col xs="12" md="5" lg="6">
            <Row className="pt-4">
              <Col xs="12" className="add-new">
                <p>Add New</p>
              </Col>
              <Col xs="12" md="12" className=" rounded ">
                <label className="cardl-label">Card Number</label>
                <CardNumberElement className="cardid"></CardNumberElement>
              </Col>
            </Row>
            <Row>
              <Col xs="12" sm="6" md="12" lg="6">
                <label className="cardl-label pt-4">Valid Through</label>
                <CardExpiryElement className="cardids" />
              </Col>
              <Col xs="12" sm="6" md="12" lg="6">
                <label className="cardl-label pt-4">CVC</label>
                <CardCvcElement className="cardids" />
              </Col>
            </Row>
            <Row>
              {/* <Col xs="12" sm="6" md="12" lg="6">
                <label className="cardl-label pt-4">Post Code</label>
                <input required className="cardids" name="post-code" value={postCode} onChange={handleChange} style={{ width: '100%' }} />
              </Col> */}
              {/* <Col xs="12" sm="6" md="12" lg="6">
                <label className="cardl-label pt-4">Biling Address</label>
                <input
                  required
                  value={billingAddress}
                  name="billing-address"
                  onChange={handleChange}
                  className="cardids"
                  style={{ width: '100%' }}
                />
              </Col> */}
            </Row>
            <Row className="mt-4 pb-3">
              <Col xs="12" sm="9" md="12">
                <button type="submit" disabled={!stripe} className="mb-3 addtoCard">
                  Add Payment Method
                </button>
              </Col>
            </Row>
          </Col>
          {cards?.length > 0 && <Col xs="0" sm="1" className="border-right vla "></Col>}
          <Col className="" xs="12" md="6" sm="12" lg="5">
            {cards.length > 0 &&
              cards.map((card, index) => {
                return (
                  <Col
                    key={index}
                    xs="12"
                    sm="12"
                    md="12"
                    lg="11"
                    xlg="8"
                    className="mt-2 mb-3 pt-4 ml-xlg-5 ml-auto"
                    style={{ border: '1px solid #d7d7d7', borderRadius: '8px' }}
                  >
                    {card.isDefault ? null : (
                      <div
                        onClick={() => cardDelete(card.cardId)}
                        style={{ position: 'absolute', zIndex: '2', top: '26px', right: '12px', cursor: 'pointer' }}
                      >
                        <AiFillDelete size={22} color="red" />
                      </div>
                    )}
                    <Row className="align-items-end position-relative">
                      <Col xs="2" sm="2">
                        <input
                          className="cardSel fragile"
                          type="radio"
                          id="male"
                          name="card"
                          value={card._id}
                          defaultChecked={card.isDefault}
                          onChange={(e) => handleCardSelect(e, card._id, card.cardId)}
                        ></input>
                      </Col>
                      <Col xs="3">
                        {/* <img className="img-fluid" src="/assets/images/icon_mastercard-new.svg" alt="payment" /> */}
                        <div className="primary-color text-capitalize" style={{ fontSize: '18px' }}>
                          {card?.brand}
                        </div>
                      </Col>
                      <Col xs="6">**** **** **** {card.lastFour}</Col>
                    </Row>
                    <Row className="justify-content-end mb-2">
                      <Col xs="7" className="mc-exp  ml-3 mb-2">
                        Exp {card.expMonth}/{card.expYear}
                      </Col>
                    </Row>
                  </Col>
                );
              })}
          </Col>
        </Row>
      </Container>
    </form>
  );
};

const stripePromise = loadStripe(
  process.env.REACT_APP_ENV === 'production' ? process.env.REACT_APP_STRIPE_PUBLIC_KEY : process.env.REACT_APP_STRIPE_PUBLIC_KEY_TEST
);

const App = (prop) => (
  <Elements stripe={stripePromise}>
    <CheckoutForm onback={() => prop.onback()} />
  </Elements>
);

export default App;
