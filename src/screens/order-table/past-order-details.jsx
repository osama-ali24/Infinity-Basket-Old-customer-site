/* eslint-disable */
import React, { useState, useEffect, useContext, useRef, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { ordersDetail } from '../../globalConstant';
import { getRequest } from '../../apiClient';
import { toast } from 'react-toastify';
import { Container, Row, Col, Table, Media } from 'react-bootstrap';
import { AppContext } from '../../global';
import IconLocation from '../../assets/images/icon_location.svg';
import MotorBike from '../../assets/images/icon_motobike.svg';
import { BiMoney } from 'react-icons/bi';

const PastOrderDetail = () => {
  const params = useParams();
  const [addons, setAddOns] = useState('');
  const [detail, setDetail] = useState({});
  const { global, setGlobal, socketConnection, socket, setInitialGlobalValues } = useContext(AppContext);
  const [statusText, setStatusText] = useState('');

  useEffect(() => {
    getOrderDetail();
    return () => {};
  }, []);

  const getOrderDetail = () => {
    const sideOpt = [];
    getRequest(`${ordersDetail}/${params.id}/details`)
      .then((res) => {
        if (res.status === 200 && res.data.success) {
          console.log('res.data.data.orderDetails', res.data.data.orderDetails.paymentMethod);
          res.data.data.orderDetails.products[0]?.sideOptions?.forEach((element) => {
            sideOpt.push(element.options);
          });
          const flatSideOptions = sideOpt?.flat();
          setAddOns(flatSideOptions);
          setDetail(res.data.data.orderDetails);
          setStatusText(res.data.data.orderDetails.statusText);
        }
        if (res?.status == 401) {
          // history.replace('/');
          toast(res?.data?.message || res?.err?.message, {
            className: 'themetoast',
          });

          setInitialGlobalValues();
          window.location.href = '/register-login';
        }
        if (res.status === 200 && res.data.success == 0) {
          toast.error(res.data.message, {
            className: 'themetoast',
          });
        }
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="order-detail">
      <Container className="position-relative">
        <span className="order-status-s" style={{ position: 'absolute', right: 15 }}>
          {statusText}
        </span>
        <section>
          <h4 className="bold">Order Details</h4>
        </section>

        <section>
          <h5>Order Summary</h5>

          <Table responsive size="sm" className="order-detail-table">
            <tbody>
              {detail?.products
                ? detail?.products.map((order, index) => (
                    <tr key={index} className="border-bottom">
                      <td className="w-25">
                        {/* <img src={order.image}/>

                        {order.name} */}

                        <Media>
                          <img width={64} height={64} className="mr-3 rounded-circle " src={order.image} alt="Generic placeholder" />
                          <Media.Body style={{ alignSelf: 'center', fontFamily: 'DMSans-Medium' }}>
                            {order.name}
                            <br />
                            {addons.map((sideOption, index) => {
                              console.log(sideOption);
                              return (
                                <>
                                  <span className="addonDetail">{`${sideOption.option}`}</span>
                                  {index < addons.length - 1 ? <span className="addonDetail">{`, `}</span> : null}
                                </>
                              );
                            })}
                          </Media.Body>
                        </Media>
                      </td>
                      <td className="text-secondary" style={{ verticalAlign: 'middle', fontFamily: 'DMSans-Medium' }}>
                        {order.quantity}
                        <small>x</small>
                      </td>
                      <td style={{ textAlign: 'end', verticalAlign: 'middle', fontFamily: 'DMSans-Medium' }}>
                        {order?.discountedPrice > 0 ? (
                          <span>Rs.{order?.discountedPrice?.toFixed(2)}</span>
                        ) : (
                          <span>Rs.{order?.price?.toFixed(2)}</span>
                        )}
                      </td>
                    </tr>
                  ))
                : null}
              <tr>
                <td style={{ fontFamily: 'DMSans-Medium' }}>Delivery Charges</td>
                <td></td>
                <td style={{ textAlign: 'end', fontFamily: 'DMSans-Medium' }}>
                  {detail?.costBreakDown?.isDeliveryFree ? 'Free' : <span> Rs.{detail?.costBreakDown?.deliveryCharges?.toFixed(2)}</span>}
                </td>
              </tr>

              <tr>
                <td style={{ fontFamily: 'DMSans-Medium' }}>Promo Discount</td>
                <td></td>
                <td style={{ textAlign: 'end', fontFamily: 'DMSans-Medium' }}>
                  {detail?.costBreakDown?.promoCodeDiscount ? <span> Rs.{detail?.costBreakDown?.promoCodeDiscount?.toFixed(2)}</span> : 0}
                </td>
              </tr>

              <tr>
                <td style={{ fontFamily: 'DMSans-Medium' }}>Total</td>
                <td></td>
                <td style={{ textAlign: 'end', fontFamily: 'DMSans-Medium' }}>Rs.{detail?.costBreakDown?.totalAmount?.toFixed(2)}</td>
              </tr>
            </tbody>
          </Table>
        </section>

        { detail?.products ? 
        <section>
        <h5>Rejected Reason</h5>
        <div className="rejected-reason">
          {detail?.products[0]?.rejectedReason}
        </div>
      </section>
      : null
      }
        <div className="my-4">
          <h3>Payment Method</h3>
          <div
            style={{
              backgroundColor: '#fafafa',
              border: `1px solid black`,
              width: 180,
              height: 60,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <BiMoney style={{ fontSize: 30, marginRight: 10 }} />
            <p style={{ margin: 0, fontSize: 14, fontWeight: 400 }}> Cash on delivery</p>
          </div>
        </div>
        <section>
          <h5>Pickup Address</h5>
          <div className="del-address-add">
            {detail?.pickUpAddress?.description}, {detail?.deliveryAddress?.city}
          </div>
        </section>
        <section>
          <h5>Delivery Address</h5>
          <div className="del-address-add">
            {detail?.deliveryAddress?.description}, {detail?.deliveryAddress?.city}
          </div>
        </section>
      </Container>
    </div>
  );
};

export default PastOrderDetail;
