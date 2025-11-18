/* eslint-disable */
import React, { useState, useContext, useEffect, memo } from 'react';
import { useHistory, Redirect } from 'react-router-dom';
import './my-cart.css';
import CartCard from '../../components/my-cart/cart-card';
import { Container, Row, Modal, Col, InputGroup, FormControl, Button, Form } from 'react-bootstrap';
import { AppContext } from '../../global';
import { getRequest, postRequest, baseUrl } from '../../apiClient';
import {
  calculations,
  postOrder,
  uploadImage,
  updateDobImages,
  savedAddress,
  checkPreOrder,
  updateDob,
  applyPromo,
} from '../../globalConstant';
import { toast } from 'react-toastify';
import { FaMapMarkerAlt, FaAngleRight, FaCreditCard } from 'react-icons/fa';
import moment from 'moment';
import axios from 'axios';

const Cart = memo(() => {
  const history = useHistory();
  const { global, setGlobal, setInitialGlobalValues } = useContext(AppContext);
  const [leftBtnClass, setLeftBtnClass] = useState('');
  const [subTotal, setSubTotal] = useState(0);
  const [deliveryType, setDeliveryType] = useState(2);
  const [rightBtnClass, setRightBtnClass] = useState('slideButtonRightActive');
  const [btnGroup, setBtnGroup] = useState('btndivRightAvtive');
  const [type, setType] = useState('delivery');
  const [costBreakDown, setCostBreakDown] = useState({});
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState('');
  const [hideBtn, setHideBtn] = useState(true);
  const [devliveryAddress, setDeliveryAddress] = useState({});
  const [ageModalShow, setAgeModalShow] = useState(false);
  const [ageRestrictionMessage, SetAgeRestrictionMessage] = useState('');
  const [dob, setDob] = useState('');
  const [isDob, setIsDob] = useState(false);
  const [promo, setPromo] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [promoCodeId, setPromoCodeId] = useState('');
  const [isPromoApplied, setIsPromoApplied] = useState(false);
  const [valImage, setValImage] = useState(0);
  const [changeRequired, setChangeRequired] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState(1); // 2 for credit card, 1 for cash on delivery
  const [imageUrl, setImageUrl] = useState({
    front: '',
    back: '',
  });

  const [changeValue, setChangeValue] = useState();

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  useEffect(() => {
    setGlobal({ ...global, loading: false });
  }, [devliveryAddress]);

  // useEffect(() => {
  //   setGlobal({ ...global, promoCodeId: promoCodeId, isPromoApplied: isPromoApplied, promoCode: promoCode });
  // }, [promoCodeId, promoCode]);
  const handlePromo = () => {
    setIsPromoApplied(false);
    const params = {
      promoCode: promo,
    };
    postRequest(applyPromo, params)
      .then((res) => {
        if (res?.data?.success && res?.data?.data) {
          setPromoCodeId(res?.data?.data?.promoCode._id);
          setIsPromoApplied(true);
          setPromoCode(res?.data?.data?.promoCode.code);
          toast(res.data.message, {
            className: 'themetoast',
          });

          //calculation api after promo code added
          let params = {
            deliveryType: deliveryType,
            products: global.cart,
            addressId: devliveryAddress?._id || '',
            manageSuccess: true,
            promoCode: res.data.data.promoCode.code,
          };

          postRequest(calculations, params)
            .then((res) => {
              if (res.status === 200 && res.data.success) {
                setCostBreakDown(res.data.data);

                // setGlobal({...global, subTotal: res.data.data.costBreakDown.orderAmount})
                // console.log(costBreakDown)
                setDeliveryAddress(res.data.data.address);
                // setGlobal({...global,costBreakDown:res.data.data})
              }
              if (res.status === 200 && res.data.success && res.data.data.isError) {
                toast.error(res.data.data.errorMessage, {
                  className: 'themetoast',
                });
              }
              if (res.status === 200 && res.data.success == 0) {
                toast.error(res.data.message);
              }
            })
            .catch((err) => console.log(err));
          //calculation api end
        } else {
          toast(res.err.message, {
            className: 'themetoast',
          });
        }
      })
      .catch((err) => {
        setIsPromoApplied(false);
        console.log(err);
      });
  };
  const handleButton = (evt) => {
    const btn = evt.target.name;
    if (btn === 'delivery') {
      setType('delivery');
      setRightBtnClass('slideButtonRightActive');
      setBtnGroup('btndivRightAvtive');
      setLeftBtnClass('slideButtonLeft');
      setDeliveryType(2);
    }
    if (btn === 'pickup') {
      setType('pickup');
      setLeftBtnClass('slideButtonLeftActive');
      setBtnGroup('');
      setRightBtnClass('slideButtonRight');
      setDeliveryType(1);
    }
  };

  useEffect(() => {
    if (!changeRequired) {
      setChangeValue();
    } else {
      setChangeValue(1000);
    }
  }, [changeRequired]);

  useEffect(() => {
    if (global?.cart?.length > 0) {
      let params = {
        deliveryType: deliveryType,
        products: global.cart,
        addressId: devliveryAddress?._id || '',
        manageSuccess: true,
      };
      promoCode ? (params.promoCode = promoCode) : null;
      postRequest(calculations, params)
        .then((res) => {
          if (res.status === 200 && res.data.success) {
            setCostBreakDown(res.data.data);
            setGlobal({ ...global, subTotal: res.data.data.costBreakDown.orderAmount });
            // console.log(costBreakDown)
            setDeliveryAddress(res.data.data.address);
            // setGlobal({...global,costBreakDown:res.data.data})
          }
          if (res.status === 200 && res.data.success && res.data.data.isError) {
            toast.error(res.data.data.errorMessage, {
              className: 'themetoast',
            });
          }
          if (res.status === 200 && res.data.success == 0) {
            toast.error(res.data.message);
          }
        })
        .catch((err) => console.log(err));
    }
  }, [JSON.stringify(global.cart), deliveryType]);

  const handleContinueShoping = () => {
    history.push('/vendor');
  };
  const handleCheckout = () => {
    if (!global.isAuthenticated) {
      history.push('/register-login');
      return;
    }

    Order();
    // resotre this 1
    // if (costBreakDown?.isPaymentMethodExist == false) {
    //   toast.error('Please provide payment information first.', {
    //     className: 'themetoast',
    //   });
    //   return;
    // }
    // setGlobal({ ...global, loading: true });
    // let param = {
    //   products: global.cart,
    // };
    // postRequest(checkPreOrder, param)
    //   .then((res) => {
    //     console.log(res);
    //     if (res?.status == 401) {
    //       setGlobal({ ...global, isAuthenticated: false, user: null });
    //       // history.replace('/');
    //       toast(res?.data?.message || res?.err?.message, {
    //         className: 'themetoast',
    //       });
    //       // setInitialGlobalValues();
    //       return history.push('/register-login');
    //       // window.location.href='/register-login';
    //     }
    //     if (costBreakDown?.isPaymentMethodExist == false) {
    //       toast.error('Please provide payment information first.', {
    //         className: 'themetoast',
    //       });
    //       return;
    //     }

    //     setGlobal({ ...global, loading: false });
    //     if (res.status === 200 && res.data.success) {
    //       if (res.data.data.isProceed == false && res.data.data.block == true) {
    //         toast.error(res.data.data.message, {
    //           className: 'themetoast',
    //         });
    //         setGlobal({ ...global, loading: false });
    //       }
    //       if (res.data.data.isProceed == false && res.data.data.block == false) {
    //         // Model
    //         setGlobal({ ...global, loading: false });
    //         setMessage(res.data.data.message);
    //         setHideBtn(false);
    //         setShow(true);
    //       }

    //       if (res.data.data.isProceed == true && res.data.data.block == false) {
    //         Order();
    //       }
    //     } else {
    //       toast.error(res.data.message, {
    //         className: 'themetoast',
    //       });
    //     }
    //   })
    //   .catch((err) => console.log(err));
  };

  const handleChangeRequired = (e) => {
    setChangeRequired(e.target.checked);
  };

  const handleChangeValue = (e) => {
    console.log(e.target.value);
    setChangeValue(parseInt(e.target.value));
  };

  const Order = () => {
    setGlobal({ ...global, loading: true });
    const params = {
      deliveryType,
      paymentMethod,
      promoCode: promoCode,
      promoCodeId: promoCodeId,
      products: global.cart,
      addressId: devliveryAddress?._id,
      ...(changeRequired && { changeType: changeValue === 1000 ? 1 : 2 }),
      ...(changeRequired && { isChangeRequired: changeRequired }),
    };

    postRequest(postOrder, params)
      .then((res) => {
        setGlobal({ ...global, loading: false });
        if (res.status === 200 && res.data.success) {
          if (res.data.data.isAgeVerificationRequired) {
            setGlobal({ ...global, loading: false });
            SetAgeRestrictionMessage(res.data.data.ageRestrictionText);
            setShow(false);
            setAgeModalShow(true);
          } else {
            setGlobal({ ...global, loading: false });
            toast.success(res.data.message, {
              className: 'themetoast',
            });
            setShow(false);
            setGlobal({ ...global, cart: [], subTotal: 0, loading: false, promoCode: '', promoCodeId: '', isPromoApplied: false });
            history.goBack();
          }
        } else {
          setGlobal({ ...global, loading: false });
          toast.error(res.data.message, {
            className: 'themetoast',
          });
          setGlobal({ ...global, loading: false });
        }
      })
      .catch((err) => {
        setGlobal({ ...global, loading: false });
        console.log(err);
      });
  };
  // const getAddress = () => {
  //   getRequest(savedAddress)
  //     .then((res) => {
  //       if (res.status === 200 && res.data.success) {
  //
  //         const address = res.data.data.addresses.find(
  //           (ele) => ele.isSelected == true
  //         );
  //
  //         setDeliveryAddress(address);
  //       } else {
  //         toast.error(res.data.message, {
  //           className: "themetoast",
  //         });
  //       }
  //     })
  //     .catch((err) => console.log(err));
  // };
  const ageModalhandleClose = () => {
    setAgeModalShow(false);
    setIsDob(false);
  };
  const ageModalhandleShow = () => setAgeModalShow(true);

  const changeDob = (e) => {
    setDob(moment(e.target.value).unix());
  };
  const confirmAge = () => {
    let params = {
      dob: dob,
    };
    postRequest(updateDob, params)
      .then((res) => {
        if (res.status === 200 && res.data.success) {
          setIsDob(true);
        } else {
          toast.error(res.data.message, {
            className: 'themetoast',
          });
        }
      })
      .catch((err) => console.log(err));
  };
  const fileChangeImage = async (event, file) => {
    event.persist();
    const filee = Math.floor(file.size / 1024 / 1000);
    if (filee > 11) return toast.error({ message: 'File cannot be greater than 10MB' });

    let bodyFormData = new FormData();
    bodyFormData.append('image', file);

    await axios({
      method: 'post',
      url: `${baseUrl}/${uploadImage}`,
      withCredentials: true,
      data: bodyFormData,
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (progress) => {
        let temp = Math.round((progress.loaded / progress.total) * 100);
        // setProgCertificate(temp);
      },
    }).then((res) => {
      if (valImage == 1) {
        setImageUrl({ ...imageUrl, front: res.data.data.url });
      }
      if (valImage == 2) {
        setImageUrl({ ...imageUrl, back: res.data.data.url });
      }
    });
  };
  const onInputClickImages = (event) => {
    event.persist();
    event.target.value = '';
  };
  const dobImages = () => {
    if (imageUrl.front == '' && imageUrl.back == '')
      return toast.error('Please upload images', {
        className: 'themetoast',
      });
    let params = {
      ageVerificationFront: imageUrl.front,
      ageVerificationBack: imageUrl.back,
    };

    postRequest(updateDobImages, params)
      .then((res) => {
        if (res.status === 200 && res.data.success) {
          toast.success(res.data.message, {
            className: 'themetoast',
          });
          setAgeModalShow(false);
          setIsDob(false);
        } else {
          toast.error(res.data.message, {
            className: 'themetoast',
          });
        }
      })
      .catch((err) => console.log(err));
  };

  const handlePaymentMethodChange = (e) => {
    console.log(e.target.value);
    setPaymentMethod(parseInt(e.target.value));
  };

  const calculateTotal = (costBreakDown) => {
    let cost =
      costBreakDown?.costBreakDown?.isDeliveryFree === false
        ? parseFloat(costBreakDown?.costBreakDown?.totalAmount - costBreakDown?.costBreakDown.deliveryAmount).toFixed(2)
        : parseFloat(costBreakDown?.costBreakDown?.totalAmount).toFixed(2) || parseFloat(global.subTotal).toFixed(2);

    if (cost === 'NaN') return 0;
    return cost;
  };

  return (
    <div>
      {global.cart.length > 0 ? (
        <Container className="mt-5">
          {/* Age Confirmation Modal */}
          <Modal show={ageModalShow} onHide={ageModalhandleClose} centered={true} backdrop={'static'}>
            <Modal.Header closeButton>
              <Modal.Title>Please confirm your age</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {isDob ? (
                <div>
                  <div> Upload front & back of your ID Card or Passport to proof your age.</div>
                  <div className="d-flex justify-content-center ">
                    <div className="mr-3">
                      {imageUrl.front != '' ? (
                        <img
                          src={imageUrl.front}
                          style={{
                            width: '150px',
                            height: '127px',
                            objectFit: 'contain',
                          }}
                        />
                      ) : (
                        <label htmlFor="file-upload-image" className=" mb-0 image-file" onClick={() => setValImage(1)}>
                          <div>Front Side</div>
                        </label>
                      )}
                      <input
                        type="file"
                        id="file-upload-image"
                        name="image"
                        accept="image/*"
                        onClick={(event) => onInputClickImages(event)}
                        onChange={(event) => fileChangeImage(event, event.target.files[0])}
                        className="d-none h-100 w-100"
                      />
                    </div>
                    <div>
                      {imageUrl.back != '' ? (
                        <img
                          src={imageUrl.back}
                          style={{
                            width: '150px',
                            height: '127px',
                            objectFit: 'contain',
                          }}
                        />
                      ) : (
                        <label htmlFor="file-upload-image" className=" mb-0 image-file" onClick={() => setValImage(2)}>
                          <div>Back Side</div>
                        </label>
                      )}
                      <input
                        type="file"
                        id="file-upload-image"
                        name="image"
                        accept="image/*"
                        onClick={(event) => onInputClickImages(event)}
                        onChange={(event) => fileChangeImage(event, event.target.files[0])}
                        className="d-none h-100 w-100"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-2">
                  <div>{ageRestrictionMessage}</div>
                  <label className="mr-2 font-weight-bold">Select Date of Birth : </label>
                  <input type="date" onChange={(e) => changeDob(e)} />
                </div>
              )}
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={ageModalhandleClose}>
                Cancel
              </Button>
              {isDob ? (
                <Button variant="primary" className="primary-bg" onClick={dobImages}>
                  Confirm
                </Button>
              ) : (
                <Button variant="primary" className="primary-bg" onClick={confirmAge}>
                  Confirm
                </Button>
              )}
            </Modal.Footer>
          </Modal>
          {/* Modal */}

          <Modal show={show} onHide={handleClose}>
            {/* <Modal.Header closeButton>
          <Modal.Title>Modal heading</Modal.Title>
        </Modal.Header> */}
            <Modal.Body>{message}</Modal.Body>
            {!hideBtn ? (
              <Modal.Footer>
                <Button variant="secondary" onClick={() => handleClose()}>
                  Cancel
                </Button>
                <Button variant="primary" className="primary-bg" onClick={() => Order()}>
                  Proceed
                </Button>
              </Modal.Footer>
            ) : null}
          </Modal>

          <Row className="border-bottom itemDesc ">
            <Col xs="12" className="mb-1">
              <Row>
                <Col xs="0" sm="4" md="6" className="onxs">
                  Order Item(s)
                </Col>
                <Col xs="4" sm="3" md="2" className="">
                  Price
                </Col>
                <Col xs="4" sm="6" md="2" className=" text-center ">
                  Quantity
                </Col>
                <Col xs="4" sm="3" md="2" className="pb-1 pl-5  text-right ">
                  Total
                </Col>
              </Row>
            </Col>
          </Row>
          {global.cart.length &&
            global.cart.map((data, index) => {
              if (data?.sideOptions) {
                var opt = null;
                if (data.sideOptions.length === 1) {
                  var { options } = data?.sideOptions[0];
                  opt = options;
                }
                if (data.sideOptions.length === 2) {
                  var { options: one } = data?.sideOptions[0];
                  var { options: two } = data?.sideOptions[1];
                  const both = [...one, ...two];
                  opt = both;
                }
              }

              return (
                <CartCard
                  key={index}
                  del={index}
                  img={data.image}
                  productName={data.name}
                  inStock={data.inStock > 0 ? true : false}
                  availableStock={data.availableStock}
                  price={data.price}
                  productId={data.productId}
                  total={data.price}
                  count={data.quantity}
                  subTotal1={global.subTotal}
                  totalPrice={data.quantity * data.price}
                  sideOptions={opt || []}
                />
              );
            })}
          <Row className="border-bottom mt-5 mb-2">
            <Col xs="12" sm="7">
              <Col xs="12" className="pl-0">
                <div className={btnGroup ? btnGroup : 'btndiv'}>
                  <button
                    onClick={handleButton}
                    // style={{ display: 'none' }}
                    name="pickup"
                    className={leftBtnClass ? leftBtnClass : 'slideButtonLeft'}
                  >
                    Pickup
                  </button>
                  <button onClick={handleButton} name="delivery" className={rightBtnClass ? rightBtnClass : 'slideButtonRight'}>
                    Delivery
                  </button>
                </div>
              </Col>
              {type === 'delivery' ? (
                <Col xs="12">
                  <Row className="my-3">
                    <Col xs="12" className="mt-3 pl-0 pb-2">
                      <span className="delTitle ">Delivery Address</span>
                    </Col>
                    {/* <Button
                  variant="delAddress"
                  onClick={() => history.push("/address-book")}
                >
                  <img
                    src="/assets/images/pin.svg"
                    className="pl-4"
                    alt="pin"
                  ></img>
                  {devliveryAddress?.description != '' ?
                  <span className="pl-5 pr-5">{devliveryAddress?.description}</span>
                  :
                  <span className="pl-5 pr-5">Please select delivery address</span>
                  }
                </Button> */}

                    <div
                      className="d-flex align-items-center p-2"
                      style={{
                        backgroundColor: '#f9f9f9',
                        borderRadius: '25px',
                        cursor: 'pointer',
                        border: '1px solid lightgray',
                        width: '395px',
                      }}

                      onClick={() => {
                        if (!global.isAuthenticated) {
                          history.push('/register-login');
                          return;
                        } else {
                          history.push({
                            pathname: '/manage-profile',
                            state: { goto: 'ab' },
                          });
                        }
                      }}
                    >
                      <div className="mr-3">
                        <FaMapMarkerAlt />
                      </div>
                      <div>
                        {devliveryAddress?.description ? (
                          <small
                            onClick={() =>
                              history.push({
                                pathname: '/manage-profile',
                                state: { goto: 'ab' },
                              })
                            }
                          >
                            {devliveryAddress?.description}
                          </small>
                        ) : (
                          <small
                            // onClick={() => {
                            //   if (!global.isAuthenticated) {
                            //     history.push('/register-login');
                            //     return;
                            //   } else {
                            //     history.push({
                            //       pathname: '/manage-profile',
                            //       state: { goto: 'ab' },
                            //     });
                            //   }
                            // }}
                          >
                            Please select delivery address
                          </small>
                        )}
                      </div>
                      <div className="ml-auto primary-color">
                        <FaAngleRight />
                      </div>
                    </div>
                  </Row>
                </Col>
              ) : null}

              <Col xs="12">
                <Row className="my-3">
                  <Col xs="12" className="mt-3 pl-0 pb-2">
                    <span className="delTitle ">Payment Method</span>
                    <div className="mt-3">
                      <Form.Check
                        inline
                        label="Cash on Delivery"
                        value={1}
                        name="group3"
                        checked={paymentMethod === 1}
                        type={'radio'}
                        className="custom-radio"
                        onChange={handlePaymentMethodChange}
                      />
                      <Form.Check
                        inline
                        label="Card Payment"
                        value={2}
                        name="group3"
                        checked={paymentMethod === 2}
                        type={'radio'}
                        className="custom-radio"
                        onChange={handlePaymentMethodChange}
                      />
                    </div>
                  </Col>
                  <div
                    className="d-flex align-items-center p-2 "
                    style={{
                      backgroundColor: 'rgb(249, 249, 249)',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      border: '1px solid lightgray',
                      width: '395px',
                      pointerEvents: paymentMethod === 2 ? 'all' : 'none',
                      opacity: paymentMethod === 2 ? 1 : 0.5,
                    }}
                    onClick={() => {
                      if (!global.isAuthenticated) {
                        history.push('/register-login');
                        return;
                      } else {
                        history.push('/payment');
                      }
                    }}
                  >
                    <div className="mr-3">
                      <FaCreditCard />
                    </div>

                    <div className="w-100 align-items-center d-flex justify-content-between">
                      <div>
                        {costBreakDown?.isPaymentMethodExist ? (
                          <small
                          // onClick={() =>
                          //   history.push({
                          //     pathname: "/payment",
                          //     state: { goto: "ab" },
                          //   })
                          // }
                          >
                            <div className="primary-color text-capitalize">{costBreakDown?.paymentMethod?.brand}</div>

                            <div>**** **** **** {costBreakDown?.paymentMethod?.lastFour}</div>
                            <div>
                              Exp {costBreakDown?.paymentMethod?.expMonth}/{costBreakDown?.paymentMethod?.expYear}
                            </div>
                          </small>
                        ) : (
                          <small
                          // onClick={() => {
                          //   if (!global.isAuthenticated) {
                          //     history.push("/register-login");
                          //     return;
                          //   } else {
                          //     history.push("/payment");
                          //   }
                          // }}
                          >
                            Please add payment method
                          </small>
                        )}
                      </div>
                      <div
                        className="ml-2 primary-color"
                        // onClick={() =>
                        //   history.push({
                        //     pathname: "/payment",
                        //   })
                        // }
                      >
                        <FaAngleRight />
                      </div>
                    </div>
                  </div>
                </Row>
              </Col>
              <Col xs="12" sm="8" className="mt-4 p-0">
                <InputGroup className="mb-3">
                  <FormControl
                    className={!isPromoApplied ? 'inputPromo' : 'inputPromo '}
                    placeholder="Promo Code"
                    aria-label="Recipient's username"
                    aria-describedby="basic-addon2"
                    onChange={(e) => setPromo(e.target.value)}
                  />
                  <InputGroup.Append>
                    <InputGroup.Text className="promoBtn" id="basic-addon2">
                      <button className="promoBtn" onClick={handlePromo} type="submit">
                        Apply
                      </button>
                    </InputGroup.Text>
                  </InputGroup.Append>
                </InputGroup>
              </Col>
            </Col>
            <Col sm="5">
              <Row className="calText my-2">
                <Col xs="6" md={{ span: 5, offset: 3 }} className="bold text-secondary text-left">
                  Subtotal:
                </Col>
                <Col xs="6" md={{ span: 4 }} className="text-right">
                  Rs.
                  {parseFloat(costBreakDown?.costBreakDown?.orderAmount).toFixed(2) === 'NaN'
                    ? 0
                    : parseFloat(costBreakDown?.costBreakDown?.orderAmount).toFixed(2)}
                </Col>
              </Row>
              <Row className="calText my-2">
                {/* <Col xs="6" className="text-left">
              Service Charge:
            </Col> */}
                {/* <Col xs="6" className="text-right">
              Rs.10.00
            </Col> */}
              </Row>
              {!costBreakDown?.costBreakDown?.isDeliveryFree && deliveryType == 2 && Object.keys(devliveryAddress).length > 0 ? (
                <Row className="calText my-2">
                  <Col xs="6" md={{ span: 5, offset: 3 }} className="bold text-secondary text-left">
                    Delivery Fee:
                  </Col>
                  <Col xs="6" md={{ span: 4 }} className="text-right">
                    {costBreakDown?.costBreakDown?.isDeliveryFree
                      ? 'Free'
                      : `Rs.${parseFloat(costBreakDown?.costBreakDown?.deliveryAmount).toFixed(2)}`}
                  </Col>
                </Row>
              ) : null}

              {costBreakDown?.costBreakDown?.promoCodeDiscount ? (
                <Row className="calText">
                  <Col xs="6" md={{ span: 5, offset: 3 }} className="bold text-secondary text-left">
                    Promo Discount:
                  </Col>
                  <Col xs="6" md={{ span: 4 }} className="text-right">
                    {costBreakDown?.costBreakDown?.promoCodeDiscount
                      ? `Rs.${parseFloat(costBreakDown?.costBreakDown?.promoCodeDiscount).toFixed(2)}`
                      : null}
                  </Col>
                </Row>
              ) : null}
            </Col>
          </Row>

          <Row className="border-bottom mb-2">
            {paymentMethod == 1 ? (
              <Col sm="7" className="change-required-wrapper">
              <Form.Check type="switch" id="custom-switch" label="Change Required" onChange={handleChangeRequired} />
              <div className="mt-3" style={{ pointerEvents: changeRequired ? 'auto' : 'none' }}>
                <Form.Check
                  inline
                  label="1000"
                  value={1000}
                  name="group1"
                  checked={changeValue === 1000}
                  type={'radio'}
                  className="custom-radio change-required-radio"
                  onChange={handleChangeValue}
                />
                <Form.Check
                  inline
                  label="5000"
                  value={5000}
                  name="group1"
                  checked={changeValue === 5000}
                  type={'radio'}
                  className="custom-radio change-required-radio"
                  onChange={handleChangeValue}
                />
              </div>
            </Col>
            ) : ''}
            
            <Col xs="12" sm="5">
              <Row className="pb-4 pt-2 total">
                <Col xs="6" md={{ span: 5, offset: 3 }} className=" text-lg-left">
                  Total:
                </Col>
                <Col xs="6" md={{ span: 4 }} className="text-right">
                  Rs.
                  {calculateTotal(costBreakDown)}
                  {/* {global.costBreakDown.costBreakDown.totalAmount} */}
                </Col>
              </Row>
            </Col>
          </Row>
          <Row className="mb-4 mt-4 text-center">
            <Col sm="4" xs="12" className="mb-4 mt-3 ">
              <button className="checkout w-75 " onClick={handleContinueShoping}>
                Continue Shoping
                {/* <span className="d-flex text-left">{" Rs." + subTotal}</span> */}
              </button>
            </Col>
            <Col sm="4"></Col>
            <Col sm="4" xs="12" className="text-center">
              <button className="checkout w-75 mb-3 mt-3 mb-md-0" onClick={handleCheckout}>
                Checkout Now
                {/* <span className="d-flex text-left">{" Rs." + subTotal}</span> */}
              </button>
            </Col>
          </Row>
        </Container>
      ) : (
        <Container className="text-center my-5">
          <img src="/assets/images/empty_cart.svg" width="300px" />
          <h2 className="mt-5">Cart is Empty</h2>
        </Container>
      )}
    </div>
  );
});
export default Cart;
