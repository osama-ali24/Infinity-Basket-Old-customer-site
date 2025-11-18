/* eslint-disable */
import React, { useContext, useEffect, useState } from 'react';
import { Button, Col, Container, Form, Modal, Row } from 'react-bootstrap';
import { AiFillMinusCircle, AiFillPlusCircle } from 'react-icons/ai';
import ReactImageMagnify from 'react-image-magnify';
import { getRequest } from '../../apiClient';
import { productDetail } from '../../globalConstant';
import { AppContext } from '../../global';
import { toast } from 'react-toastify';
import { useHistory, useLocation, useParams } from 'react-router-dom';
import moment from 'moment';
import momentTz from 'moment-timezone';
import './product.css';
import GoBack from '../../components/common/goBack';
import { BiMinus, BiPlus } from 'react-icons/bi';
import FAST_AS_FUCK_ICON from '../../assets/images/fast_as_fuck.png';
import AUTHENTIC_ICON from '../../assets/images/authentic.png';
import EASY_RETURN_ICON from '../../assets/images/easy return.png';
import SECURE_ICON from '../../assets/images/secure_shopping.png';

const Product = () => {
  const history = useHistory();
  let params = useParams();
  const location = useLocation();

  const { global, setGlobal, setInitialGlobalValues } = useContext(AppContext);
  let { cart } = global;
  const [item, setItem] = useState(true);
  const [productData, setProductData] = useState({});
  const [quantity, setQuantity] = useState(1);
  const [imageProps, setImageProps] = useState({});
  const [modalShow, setModalShow] = useState(false);
  const [inCart, setInCart] = useState([]);
  const [sideOptions, setSideOptions] = useState([]);
  const [optionIdArrayCB, setOptionIdArrayCB] = useState([]);
  const [optionsCB, setOptionsCB] = useState([]);
  const [so, setSo] = useState([]);

  const [optionIdArrayRB, setOptionIdArrayRB] = useState([]);
  const [optionsRB, setOptionsRB] = useState([]);
  const [soR, setSoR] = useState([]);

  const productIcons = [
    { label: 'Fast shipping', icon: FAST_AS_FUCK_ICON },
    { label: 'Always Authentic', icon: AUTHENTIC_ICON },
    { label: 'Easy Returns', icon: EASY_RETURN_ICON },
    { label: 'Secure Shopping', icon: SECURE_ICON },
  ];

  const getPrice = () => {
    if (productData?.promotionalPrice > 0) return productData?.promotionalPrice;
    if (productData?.discountedPrice > 0 && !productData?.promotionalPrice) return productData?.discountedPrice;
    return productData?.price;
  };

  const addToCart = () => {
    console.clear();
    console.log(global);
    let productItem = {
      merchantId: productData?.merchant?._id,
      merchantName: productData?.merchant?.name,
      merchantTypeName: productData?.merchant?.merchantTypeName,
      merchantAddress: productData?.merchant?.address,
      isPreOrder: productData?.merchant?.isPreOrder,
      availableStock: productData?.stockAvailable,
      name: productData?.name,
      inStock: productData?.stockAvailable,
      image: productData?.image,
      promotionalPrice: productData?.promotionalPrice,
      price: getPrice(),
      productId: productData?._id,
      quantity: quantity,
      discountedPrice: productData?.discountedPrice,
      merchantTypeId: productData?.merchant?.merchantTypeId,
      totalPrice: quantity * productData?.price,
      instructions: '',
      // sideOptions: [so, soR],
    };

    if (so && so?.options) {
      productItem.sideOptions = [so];
    }
    if (soR && soR?.options) {
      productItem.sideOptions = [soR];
    }

    if (so && soR && soR?.options && so?.options) {
      productItem.sideOptions = [so, soR];
    }

    soR?.options &&
      soR?.options.forEach((option) => {
        productItem.price += option.price;
      });
    so?.options &&
      so?.options.forEach((option) => {
        productItem.price += option.price;
      });

    if (isSameMerchant()) {
      const id = productItem.productId;
      const found = cart.filter((item) => {
        return item.productId === id;
      });

      // if (found.length) {
      //   const index = global.cart.indexOf(found[0]);

      //   found.quantity = quantity || 1;

      //   let updatedCart = global.cart;
      //   updatedCart[index].quantity += quantity || 1;
      //   return setGlobal({ ...global, cart: updatedCart });
      // }
      // console.table(productItem)
      cart.push(productItem);
      const pirceTotal = global.subTotal + productItem.price * quantity;
      // setQuantity(1)

      setGlobal({
        ...global,
        cart: cart,
        subTotal: pirceTotal,
        clearPrevious: false,
      });

      history.goBack();
      // const already = check();
      // setInCart(already);
    } else {
      setModalShow(true);
    }
  };
  const isSameMerchant = () => {
    let isSame = true;
    const {
      merchant: { merchantTypeId },
    } = productData;
    if (cart.length === 0) return isSame;

    cart.forEach((element) => {
      if (merchantTypeId !== element.merchantTypeId) {
        isSame = false;
      }
    });
    return isSame;
  };
  const check = () => {
    const found = global.cart.filter((item) => item.productId === location.state.productId);
    return found;
  };

  useEffect(() => {
    const {
      location: {
        state: { catIndex, catId },
      },
    } = history;
    console.clear();
    console.log('product');
    console.log({ catIndex }, { catId });
    if (catIndex === '' || catId === '') return;
    setGlobal({ ...global, catIndex: catIndex, catId: catId });
  }, []);

  useEffect(() => {
    // console.log(history);

    getProductDetail();
    // const already = check();

    // setInCart(already);

    const cartItems = global.cart;

    // if (cartItems.length) {
    //   const index = cartItems.findIndex(({ productId }) => productId === location.state.productId);

    //   if (index !== -1) {
    //     const alreadyItems = cartItems[index];
    //     const qty = alreadyItems.quantity;
    //     setQuantity(qty);
    //   }
    // }
  }, []);
  const getProductDetail = () => {
    //  setGlobal({ ...global, loading: true });

    getRequest(`${productDetail}/${params.product_name}/details?weekDay=${moment().format('dddd')}&timeZone=${momentTz.tz.guess()}`).then(
      (res) => {
        // setGlobal({ ...global, loading: false });
        if (res.status == 200 && res.data.success) {
          setProductData(res.data.data.productFound);
          setImageProps({
            smallImage: {
              alt: 'Phasellus laoreet',
              isFluidWidth: true,
              src: res.data.data.productFound.image,
            },
            largeImage: {
              src: res.data.data.productFound.image,
              width: 800,
              height: 800,
            },
            enlargedImageContainerStyle: { background: '#fff', zIndex: 9 },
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
        if (res.status == 200 && res.data.success == 0) {
          toast(res.data.message, {
            className: 'themetoast',
          });
        }
      }
    );
  };
  const changeImage = (val) => {
    setImageProps({
      smallImage: {
        alt: 'Phasellus laoreet',
        isFluidWidth: true,
        src: val,
      },
      largeImage: {
        src: val,
        width: 800,
        height: 800,
      },
      enlargedImageContainerStyle: { background: '#fff', zIndex: 9 },
    });
  };
  const increment = (price) => {
    if (quantity < productData.stockAvailable) {
      setQuantity(quantity + 1);
      // const sub = global.subTotal + price;
      // setGlobal({
      // ...global,
      // cart: cartArray,
      // subTotal: sub,
      // });
    } else {
      toast.error('Out of stock', {
        className: 'themetoast',
      });
    }
  };
  const decrement = (price) => {
    if (quantity === 1) {
      return;
    }
    setQuantity(quantity - 1);
    // const sub = global.subTotal - price;
    // setGlobal({
    // ...global,
    // cart: cartArray,
    // subTotal: sub,
    // });
    //here
  };
  const clearPreviousItemsInCart = () => {
    cart = [];
    setGlobal({ ...global, cart: cart, subTotal: 0, clearPrevious: true });
    setModalShow(false);
  };
  useEffect(() => {
    if (global.clearPrevious) {
      addToCart();
      // setGlobal({ ...global, clearPrevious:false});
      // previous();
    }
  }, [global.clearPrevious]);
  useEffect(() => {
    if (optionIdArrayCB.length && optionsCB.length) {
      const obj1 = {
        optionIds: optionIdArrayCB,
        options: optionsCB,
      };

      setSo((prevState) => {
        return { ...prevState, optionIds: optionIdArrayCB, options: optionsCB };
      });
    }
  }, [optionIdArrayCB, optionsCB]);

  useEffect(() => {
    if (optionIdArrayRB.length && optionsRB.length) {
      const obj1 = {
        optionIds: optionIdArrayRB,
        options: optionsRB,
      };

      setSoR((prevState) => {
        return { ...prevState, optionIds: optionIdArrayRB, options: optionsRB };
      });
    }
  }, [optionIdArrayRB, optionsRB]);
  const previous = () => {
    setGlobal({ ...global, clearPrevious: false });
  };
  // useEffect(() => {
  //   setGlobal({ ...global, itemQty: quantity });
  //   const cartItems = global.cart;
  //   const index = cartItems.findIndex(({ productId }) => productId === location.state.productId);
  //   if (index !== -1) {
  //     const updateItems = cartItems[index];
  //     updateItems['quantity'] = quantity;
  //     const filteredItems = cartItems.slice(0, index).concat(cartItems.slice(index + 1, cartItems.length));
  //     filteredItems.push(updateItems);
  //   }
  // }, [quantity]);

  const handleSideOptions = (evt, item, soId) => {
    const type = evt.target.type;
    const sideOptionName = evt.target.name;
    const sideOptionId = soId;

    if (type === 'checkbox') {
      if (optionIdArrayCB.indexOf(item._id) === -1) {
        setOptionIdArrayCB((oldArray) => [...oldArray, item._id]);
        setOptionsCB((oldArray) => [...oldArray, { option: item.option, price: item.price }]);
        const obj1 = {
          _id: sideOptionId,
          select: 2,
          optionIds: optionIdArrayCB,
          options: optionsCB,
        };

        setSo(obj1);
      }
      if (optionIdArrayCB.indexOf(item._id) !== -1) {
        if (evt.target.checked === false) {
          const filterIdCB = optionIdArrayCB.filter((itemc) => {
            return itemc !== item._id;
          });

          setOptionIdArrayCB(filterIdCB);

          const filterOpCB = optionsCB.filter((itemc) => {
            return itemc.option !== item.option;
          });

          setOptionsCB(filterOpCB);
          const obj1 = {
            _id: sideOptionId,
            select: 2,
            optionIds: filterIdCB,
            options: filterOpCB,
          };
          setSo(obj1);
        }
      }
    }
    if (type === 'radio') {
      setOptionIdArrayRB([item._id]);
      setOptionsRB([{ option: item.option, price: item.price }]);
      const obj1 = {
        _id: sideOptionId,
        select: 1,
        optionIds: optionIdArrayRB,
        options: optionsRB,
      };

      setSoR(obj1);
    }
  };
  return (
    <div className="product-page mt-5">
      <Container>
        <Row className="m-0 mb-5">
          <Col md={7} className="d-flex pl-0">
            <div className="img-gallery">
              <ul>
                {productData?.imagesArray &&
                  productData?.imagesArray.map((val, index) => (
                    <li key={index} onClick={() => changeImage(val)}>
                      <img src={val} alt="count" />
                    </li>
                  ))}
              </ul>
            </div>
            <Col>
              {Object.keys(imageProps).length ? (
                <div style={{ width: '100%' }}>
                  {' '}
                  <ReactImageMagnify {...imageProps} />{' '}
                </div>
              ) : null}
            </Col>
          </Col>
          <Col xs="12" md={5} className="mt-2 mt-md-0 ">
            {/* <div className="d-flex justify-content-between">
              <div>
                <AiFillStar size={25} className="primary-color" />
                <span className="rating-txt ml-1">1 customer review</span>
              </div>
              <div className="position">SKU: ED1420</div>
            </div> */}
            <h2>{productData?.name}</h2>
            {productData?.stockAvailable > 0 ? (
              <div className="instock">
                {' '}
                Available In Stock: <span className="text-dark bold">{productData?.stockAvailable}</span>
              </div>
            ) : null}
            {/* <div className="mt-2 text-secondary">
              <b>{productData?.merchant?.endTime}</b>
            </div> */}
            <div className="mt-2 text-secondary">
              <b>
                {productData?.quantityInUnit} {productData?.unit}
              </b>
            </div>
            <Row className="">
              <Col className="product-price-box ">
                <Col xs="12" md={12} className="product-price-box-inner ">
                  {/* <div className="price">Rs. 32.99</div> */}
                  <Row className="">
                    <Col xs="6" md="7" lg="7" className=" pb-0 mb-0 m-0 p-0 bg pr-lg-5 d-flex align-items-center">
                      <span className="price mt-2">
                        {productData?.discountedPrice || productData?.promotionalPrice > 0 ? (
                          <>
                            <del>Rs.{productData?.price} </del>
                            {/* <del className="dcp">{productData?.discountedPrice} </del> */}
                          </>
                        ) : (
                          <span style={{ color: '#f9b123' }}>Rs.{productData?.price || '...'} </span>
                        )}
                        <span style={{ marginLeft: '4px', fontSize: '22px', color: '#f9b123' }}>
                          {' '}
                          {productData?.promotionalPrice > 0 ? `Rs. ${productData?.promotionalPrice}` : null}{' '}
                        </span>
                        <span style={{ marginLeft: '4px', fontSize: '22px', color: '#f9b123' }}>
                          {' '}
                          {productData?.discountedPrice > 0 && !productData?.promotionalPrice
                            ? `Rs.${productData?.discountedPrice}`
                            : null}{' '}
                        </span>
                      </span>
                    </Col>
                    <Col xs="6" md="5" className="pl-4 pl-md-0 mt-lg-2 pl-lg-5">
                      {productData.stockAvailable > 0 ? (
                        <>
                          <div className="d-flex align-items-center justify-content-center  text-center pl-md-0  mr-lg-4 ">
                            <button
                              className="mr-2 bg-white counter_btn"
                              onClick={() => decrement(productData.discountedPrice > 0 ? productData.discountedPrice : productData?.price)}
                            >
                              <BiMinus />
                            </button>

                            <span className="quantity mx-3">{quantity}</span>
                            <button
                              className="ml-2 counter_btn counter_btn_second"
                              onClick={() => increment(productData.discountedPrice > 0 ? productData.discountedPrice : productData?.price)}
                            >
                              <BiPlus />
                            </button>
                          </div>
                        </>
                      ) : (
                        <div className="d-flex align-items-center  text-justify  text-center mt-3">
                          <div className="text-danger">Out of Stock</div>
                        </div>
                      )}
                    </Col>
                  </Row>
                </Col>
                <Col xs="12">
                  <div>
                    {productData.stockAvailable > 0 ? (
                      <button className="cart-btn" onClick={() => addToCart()}>
                        Add to cart
                      </button>
                    ) : // <div className="text-danger font-weight-bold">Out of Stock</div>
                    null}
                  </div>
                </Col>
              </Col>
            </Row>

            <Row className="justify-content-end ">
              <Col xs="12" md="6" className=" text-center mt-2">
                {item ? null : (
                  <button className="cart-btn" onClick={() => addToCart()}>
                    Add to cart
                  </button>
                )}
              </Col>
            </Row>

            {/* im here */}

            <Row className="g-5 my-2">
              {productIcons.map(({ label, icon }, index) => (
                <Col className="my-3" xs={4} sm={3} md={4} xl={3} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <img src={icon} alt="" style={{ width: 30, height: 30 }} />
                  <p style={{ fontSize: 12, margin: 0 }}>{label}</p>
                </Col>
              ))}
            </Row>
            <Row className="mt-4">
              <Col>
                <b>Description:</b> <p style={{ wordWrap: 'anywhere' }}>{productData?.description}</p>
              </Col>
            </Row>
          </Col>
        </Row>
        {/*
        <Row className="m-0">
          <Col md={8} >
            <h3 className="bold">Description</h3>
            <div
              style={{
                height: "500px",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundImage: `url(${
                  require("../../assets/images/img_tesco.png").default
                })`,
              }}
            ></div>
                    <Review/>
          </Col>
        </Row>
       */}
        <Row>
          {productData?.sideOptions?.length ? (
            <Col xs="12" className="pl-0 mb-4">
              <p className="addons pl-3  pl-md-0">Add-ons</p>
            </Col>
          ) : null}
          <Col md="6">
            <div>
              <Form>
                {productData?.sideOptions &&
                  productData?.sideOptions?.map((sideOption, index) => {
                    if (sideOption.select === 1) {
                      return (
                        <div key={index}>
                          <fieldset>
                            <Form.Group as={Row} className="border">
                              <>
                                <p className="sideOptionTitle pl-3 pt-2 pl-md-3">{sideOption.title}</p>
                                {sideOption?.options.map((item, index) => {
                                  return (
                                    <Col sm={12} className="mb-3" key={index}>
                                      <Form.Check
                                        className="fragile2"
                                        type="radio"
                                        onChange={(e) => handleSideOptions(e, item, sideOption._id)}
                                        label={
                                          <Container>
                                            <Row>
                                              <Col xs="8" md="9">
                                                <span className="pl-5  iname">{item.option}</span>
                                              </Col>
                                              <Col xs="4" md="3">
                                                <span className="iprice">{'+' + ' ' + 'Rs.' + item.price}</span>
                                              </Col>
                                            </Row>
                                          </Container>
                                        }
                                        value={item.option}
                                        name={sideOption.title}
                                        id={item._id}
                                      />
                                    </Col>
                                  );
                                })}
                              </>
                            </Form.Group>
                          </fieldset>
                        </div>
                      );
                    } else {
                      return (
                        <div key={index}>
                          <fieldset>
                            <Form.Group as={Row} className="border">
                              <>
                                <p className="sideOptionTitle pl-3 pt-2 pl-md-3">{sideOption.title}</p>
                                {sideOption?.options.map((item, index) => {
                                  return (
                                    <Col sm={12} className="mb-3" key={index}>
                                      <Form.Check
                                        type="checkbox"
                                        onChange={(e) => handleSideOptions(e, item, sideOption._id)}
                                        className="fragile1"
                                        label={
                                          <Container>
                                            <Row>
                                              <Col xs="8" sm="9" md="9" lg="10" xlg="10">
                                                <span className="  iname">{item.option}</span>
                                              </Col>
                                              <Col xs="3" sm="2" md="3" lg="2" xlg="2">
                                                <span className="iprice">{'+' + ' ' + 'Rs. ' + item.price}</span>
                                              </Col>
                                            </Row>
                                          </Container>
                                        }
                                        value={item.option}
                                        name={sideOption.title}
                                        id={item._id}
                                      />
                                    </Col>
                                  );
                                })}
                              </>
                            </Form.Group>
                          </fieldset>
                        </div>
                      );
                    }
                  })}
              </Form>
            </div>
          </Col>
        </Row>
      </Container>

      <Modal
        aria-labelledby="contained-modal-title-vcenter"
        className="order-modal-backdrop"
        show={modalShow}
        onHide={() => setModalShow(false)}
        backdrop={false}
        centered={true}
      >
        {/* <Modal.Header closeButton={false}>
          <Modal.Title id="contained-modal-title-vcenter">
            Pre-order from {productData && productData?.merchantDetails?.name}
          </Modal.Title>
        </Modal.Header> */}
        <Modal.Body className=" show-grid">
          <Container>
            <Row>
              <Col xs={12} md={12}>
                <div className="py-4">
                  You are about to add product from a different vendor into your cart. It will clear all previous items added in your cart.
                </div>
              </Col>
            </Row>
          </Container>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => clearPreviousItemsInCart()} className="primary-bg">
            Add To Cart
          </Button>
          <Button className="bg-secondary" onClick={() => setModalShow(false)}>
            Cancel
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Product;
