/* eslint-disable */
import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Table, Breadcrumb, Tabs, Tab } from 'react-bootstrap';
import { getOrders } from '../../globalConstant';
import { getRequest } from '../../apiClient';
import { toast } from 'react-toastify';
import { useLocation, useHistory } from 'react-router-dom';
import moment from 'moment';
import { AppContext } from '../../global';
import Empty from '../../assets/images/undraw_empty.svg';
import { Fragment } from 'react';

const ActiveOrders = ({ sel }) => {
  const [orders, setOrders] = useState([]);
  const [allOrders, setAllOrders] = useState([]);
  const { pathname } = useLocation();
  const history = useHistory();
  const { global, setGlobal, setInitialGlobalValues, socketConnection, socket, socketResponse } = useContext(AppContext);

  useEffect(() => {
    getOrdersListing();

    return () => {};
  }, []);

  const changeStatusInListing = (res) => {
    const values = [...orders];
    const index = values.findIndex((ele) => ele._id == res.socket.resource.orderId);
    if (index == -1) return;
    values[index] = {
      ...values[index],
      statusText: res.socket.resource.statusText,
    };
    setOrders(values);
  };
  // useEffect(() => {
  //   if (socket && allOrders) {
  //     socket.on("merchantOrderAccepted", (res) => {
  //
  //       toast.info(res.socket.resource.message, {
  //         className: "themetoast",
  //       })
  //       const values = [...orders];
  //       const index = values.findIndex(
  //         (ele) => ele._id == res.socket.resource.orderId
  //       );
  //       if (index == -1) return;
  //       values[index] = {
  //         ...values[index],
  //         statusText: res.socket.resource.statusText,
  //       };
  //       setOrders(values);
  //     });
  //     socket.on("merchantOrderAcceptedAndReadyForPickup", (res) => {
  //
  //       toast.info(res.socket.resource.message, {
  //         className: "themetoast",
  //       })
  //       const values = [...orders];
  //       const index = values.findIndex(
  //         (ele) => ele._id == res.socket.resource.orderId
  //       );
  //       if (index == -1) return;
  //       values[index] = {
  //         ...values[index],
  //         statusText: res.socket.resource.statusText,
  //       };

  //       setOrders(values);
  //     });
  //     socket.on("spOrderAccept", (res) => {
  //
  //       toast.info(res.socket.resource.message, {
  //         className: "themetoast",
  //       })
  //       const values = [...orders];
  //       const index = values.findIndex(
  //         (ele) => ele._id == res.socket.resource.orderId
  //       );
  //       if (index == -1) return;
  //       values[index] = {
  //         ...values[index],
  //         statusText: res.socket.resource.statusText,
  //       };

  //       setOrders(values);
  //     });
  //     socket.on("spOrderReached", (res) => {
  //
  //       toast.info(res.socket.resource.message, {
  //         className: "themetoast",
  //       })
  //       const values = [...orders];
  //       const index = values.findIndex(
  //         (ele) => ele._id == res.socket.resource.orderId
  //       );
  //       if (index == -1) return;
  //       values[index] = {
  //         ...values[index],
  //         statusText: res.socket.resource.statusText,
  //       };

  //       setOrders(values);
  //     });
  //     socket.on("spOrderDelivered", (res) => {
  //
  //       toast.info(res.socket.resource.message, {
  //         className: "themetoast",
  //       })
  //       const values = [...orders];
  //       const index = values.findIndex(
  //         (ele) => ele._id == res.socket.resource.orderId
  //       );
  //       if (index == -1) return;
  //       values[index] = {
  //         ...values[index],
  //         statusText: res.socket.resource.statusText,
  //       };

  //       setOrders(values);
  //     });
  //     socket.on("spOrderCancelled", (res) => {
  //
  //       toast.info(res.socket.resource.message, {
  //         className: "themetoast",
  //       })
  //       const values = [...orders];
  //       const index = values.findIndex(
  //         (ele) => ele._id == res.socket.resource.orderId
  //       );
  //       if (index == -1) return;
  //       values[index] = {
  //         ...values[index],
  //         statusText: res.socket.resource.statusText,
  //       };

  //       setOrders(values);
  //     });
  //     socket.on("merchantOrderCancelled", (res) => {
  //
  //       const values = [...orders];
  //       const index = values.filter(
  //         (ele) => ele._id !== res.socket.resource.orderId
  //       );
  //       toast.info(res.socket.resource.message, {
  //         className: "themetoast",
  //       })
  //       // if (index == -1) return;
  //       // values[index] = {
  //       //   ...values[index],
  //       //   statusText: res.socket.resource.statusText,
  //       // };

  //       setOrders(index);
  //     });
  //     socket.on("merchantOrderRejected", (res) => {
  //
  //       toast.info(res.socket.resource.message, {
  //         className: "themetoast",
  //       })
  //       const values = [...orders];
  //       const index = values.findIndex(
  //         (ele) => ele._id == res.socket.resource.orderId
  //       );
  //       if (index == -1) return;
  //       values[index] = {
  //         ...values[index],
  //         statusText: res.socket.resource.statusText,
  //       };
  //       setOrders(values);
  //     });
  //   }
  //   return () => {
  //     if (socket) {
  //       socket.removeListener("merchantOrderAccepted");
  //       socket.removeListener("merchantOrderAcceptedAndReadyForPickup");
  //       socket.removeListener("merchantOrderAccepted");
  //       socket.removeListener("merchantOrderCancelled");
  //       socket.removeListener("merchantOrderRejected");
  //       socket.removeListener('spOrderReached');
  //       socket.removeListener('spOrderDelivered');
  //       socket.removeListener('spOrderAccept');
  //       socket.removeListener('spOrderCancelled');
  //     }
  //   };
  // }, [socket, allOrders]);
  useEffect(() => {
    if (socketResponse) {
      if (socketResponse?.socket?.resource?.status === 2) {
        changeStatusInListing(socketResponse);
      }
      if (socketResponse?.socket?.resource?.status === 3) {
        changeStatusInListing(socketResponse);
      }
      if (socketResponse?.socket?.resource?.status === 4) {
        changeStatusInListing(socketResponse);
      }
      if (socketResponse?.socket?.resource?.status === 6) {
        changeStatusInListing(socketResponse);
      }
      if (socketResponse.socket?.resource?.status === 7) {
        changeStatusInListing(socketResponse);
      }
      if (socketResponse?.socket?.resource?.status === 10) {
        changeStatusInListing(socketResponse);
      }
      if (socketResponse?.socket?.resource?.status === 11) {
        changeStatusInListing(socketResponse);
      }
      if (socketResponse?.socket?.resource?.status === 12) {
        changeStatusInListing(socketResponse);
      }
    }
  }, [socketResponse]);
  const getOrdersListing = () => {
    getRequest(`${getOrders}?offset=0&limit=20&listType=1`)
      .then((res) => {
        if (res.status === 200 && res.data.success) {
          setOrders(res.data.data.ordersFound);
          setAllOrders(res.data.data.ordersFound);
        }
        if (res?.status == 401) {
          // history.replace('/');
          toast(res?.data?.message || res?.err?.message, {
            className: 'themetoast',
          });

          // setInitialGlobalValues();
          setGlobal({ ...global, isAuthenticated: false, user: null });
          return history.push('/register-login');
          // return <Redirect to="/register-login"></Redirect>
          //  window.location.href='/register-login';
        }
        if (res.status === 200 && res.data.success === 0) {
          toast.error(res.data.message, {
            className: 'themetoast',
          });
        }
      })
      .catch((err) => console.log(err));
  };
  const details = (order) => {
    if (sel) {
      history.push(`orders/${order._id}`);
    } else history.push(`${pathname}/${order._id}`);
  };

  return (
    <Fragment>
      <Table hover responsive>
        <thead>
          <tr className="table-row">
            <th>Merchant Name</th>
            <th>Order Id</th>
            <th>Total Products</th>
            <th>Total Price</th>
            <th>Order Time</th>
            <th>Order Status</th>
            <th>Order Detail</th>
          </tr>
        </thead>
        <tbody>
          {orders?.length > 0 ? (
            orders.map((order) => {
              return (
                <tr key={order._id}>
                  <td>{order.merchantName}</td> <td>{order.orderId}</td>
                  <td>{order.totalItems}</td>
                  <td>{order?.totalAmount?.toFixed(2)}</td>
                  <td>{moment.unix(order.orderDate).format('hh:mm, YYYY/MM/DD ')}</td>
                  <td>
                    <span className="order-status">{order.statusText}</span>
                  </td>
                  <td onClick={() => details(order)}>
                    {' '}
                    <span className="order-detaila">Detail</span>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td>
                <div className="py-3 font-weight-bold" style={{ fontSize: '18px' }}>
                  {' '}
                  {/* No record found */}
                </div>
              </td>
            </tr>
          )}
        </tbody>
      </Table>
      {orders?.length == 0 ? (
        <div className="text-center mb-3">
          <img src={Empty} width="50%" />
          <div className="py-3 font-weight-bold" style={{ fontSize: '18px' }}>
            No Record Found
          </div>
        </div>
      ) : null}
    </Fragment>
  );
};

export default ActiveOrders;
