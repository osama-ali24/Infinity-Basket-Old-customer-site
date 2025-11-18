/* eslint-disable */
import React, { useState, useEffect, useContext, memo } from 'react';
import Counter from './counter';
import { Container, Row, Col, Modal, Button } from 'react-bootstrap';
import { AppContext } from '../../global';
import { Redirect } from 'react-router-dom';

const CartCard = memo(
  ({
    img,
    productName,
    inStock,
    price,
    total,
    del,
    subTotal1,
    productId,
    count,
    totalPrice,
    sideOptions,
    availableStock,
    // costBreakDown
  }) => {
    const { global, setGlobal } = useContext(AppContext);
    const [quantity, setQty] = useState(count);
    const [subTotal, setSubTotal] = useState(0);
    const [showdel, setShowDel] = useState(false);
    const [delItem, setDelItem] = useState('');
    const [delCount, setDelCount] = useState('');

    const handleClose = () => {
      setGlobal({ ...global, isNoDel: false });
    };
    // const [totalPrice, setTotalPrice] = useState();
    const getQty = (quantity) => {
      if (quantity === 0) {
      } else {
        const cartCopy = global.cart;
        cartCopy[del].quantity = quantity;
        setGlobal({ ...global, cart: cartCopy });
        // alert("card qan")
        // alert(quantity)
        setQty(quantity);
      }
    };
    useEffect(() => {
      //  alert("cardt ")
      setQty(count);
    }, []);

    useEffect(() => {
      // alert("subtotla global 1")
      // alert(count)
      setQty(count);
    }, [subTotal1]);
    //  useEffect(() => {
    //  setTotalPrice(price * quantity);
    //   const cartArray = global.cart;
    //  let i = '';
    //  for (i of cartArray) {
    //    if (i.productId === productId) {
    //      i.quantity = quantity;
    //      i.totalPrice = quantity * price;
    //      break;
    //   }
    //  }
    // if (quantity !== count) {
    //   if (quantity > count) {
    //     const sub = global.subTotal + price;
    //     setGlobal({
    //       ...global,
    //       cart: cartArray,
    //       subTotal: sub,
    //     });
    //   }
    //   if (quantity < count) {
    //     const sub = global.subTotal - price;
    //     setGlobal({
    //       ...global,
    //       cart: cartArray,
    //       subTotal: sub,
    //     });
    //   }
    // }
    //  }, [quantity]);
    const handleDelete = () => {
      let cdel = '';
      if (global.currentDelCount === 0 || global.currentDelCount > 0) {
        cdel = global.currentDelCount;
      } else {
        cdel = del;
      }

      const cartItems = global.cart;
      console.clear();
      console.log('cart length === > ', cartItems.length);
      if (cartItems.length === 1) {
        setDelItem(global.cart[0].name);
        const decSubTotal = global.subTotal - global.cart[0].price * global.cart[0].quantity;

        setGlobal({ ...global, cart: [], subTotal: decSubTotal, isNoDel: false });
      } else {
        const filterItems = cartItems.filter((item, index) => {
          return index !== cdel;
        });
        const { price, quantity, name } = filterItems;
        setDelItem(name);
        const decSubTotal = global.subTotal - filterItems[0].price * filterItems[0].quantity;
        setGlobal({ ...global, cart: filterItems, subTotal: decSubTotal, isNoDel: false });

        //  setTimeout(() => {
        //   window.location.reload();
        //  }, 300);
      }
    };
    return (
      <>
        <Container>
          <Modal className="delModel" show={global.isNoDel} onHide={handleClose} backdrop="static" keyboard={false}>
            <Modal.Header closeButton className="model-haed">
              <Modal.Title deltitle>Confirm Delete</Modal.Title>
            </Modal.Header>
            <Modal.Body className="text-center modal-body-del">Are you sure you want to delete this product from cart?</Modal.Body>
            <Modal.Footer className="model-foo">
              <Button className="delNo" onClick={handleClose}>
                No
              </Button>
              <Button variant="danger" className="delYes" onClick={() => handleDelete(del)}>
                Yes
              </Button>
            </Modal.Footer>
          </Modal>
          <Row className="border-bottom mb-3 ">
            <Col
              xs="12"
              sm="2"
              className="text-center my-2  order-1 order-md-0"
              style={{
                height: '150px',
                display: 'flex',
                justifyContent: 'start',
                alignItems: 'center',
                margin: '0px',
                padding: '0px',
              }}
            >
              <img
                className="img-fluid"
                src={img}
                alt="count"
                style={{ objectFit: 'cover', height: '100%', width: '100%', border: '1px solid #E1E1E1', padding: '1px' }}
              ></img>
            </Col>
            <Col xs="12" sm="4" className="order-1 order-md-0 ">
              <Col xs="12" className="py-sm-3 itemTitle">
                {<span style={{ color: '#e89828' }}>{productName}</span>}
                {sideOptions.length > 0 && <br />}
                {sideOptions.length
                  ? sideOptions.map((options, index) => {
                      console.clear();
                      console.log(options);
                      return (
                        <>
                          <span className="sideOption ">{`${options.option}`}</span>
                          <span className="sideOption">{index < sideOptions.length - 1 ? ', ' : null}</span>
                        </>
                      );
                    })
                  : null}
                {sideOptions.length > 0 && <span className="sideOption ml-1">{`X ${quantity}`}</span>}
                <br />
                {/* {inStock ? <span className="inStock">In Stock: {availableStock}</span> : <span className="outOfStock">Out of Stock</span>} */}
                {/* <Row className="pt-lg-5 pt-2">
                  <Col>
                    <button className="delete pl-0 text-right text-sm-left" onClick={handleDelete}>
                      Delete
                    </button>
                  </Col>
                </Row> */}
              </Col>
            </Col>
            <Col xs="2" sm="3" md="1" className="mt-3 mb-5 mb-md-0 mt-md-0 align-self-center pl-0 itemTitle">
              <span> {'Rs.' + price?.toFixed(2)}</span>
            </Col>
            <Col xs="7" sm="6" md="4" className="mt-3 mt-md-0 mb-5 mb-md-0  text-center align-self-center">
              <Counter
                quantity={getQty}
                val={count}
                availableStock={availableStock}
                del={del}
                subto={subTotal1}
                productName={productName}
              />
            </Col>
            <Col xs="3" sm="3" md="1" className="mt-3 mt-md-0 mb-5 mb-md-0 align-self-center pr-0 pl-0 text-right itemTitle">
              {totalPrice ? 'Rs.' + totalPrice.toFixed(2) : 'Rs.' + total.toFixed(2)}
            </Col>
          </Row>
        </Container>
      </>
    );
  }
);

export default CartCard;
