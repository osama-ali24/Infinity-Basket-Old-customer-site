/* eslint-disable */
import React, { useState, useEffect, Fragment } from 'react';
import { Container, Row, Col, Table, Breadcrumb, Tabs, Tab } from 'react-bootstrap';
import { getOrders } from '../../globalConstant';
import { getRequest } from '../../apiClient';
import { toast } from 'react-toastify';
import { useLocation, useHistory } from 'react-router-dom';
import Empty from '../../assets/images/undraw_empty.svg';

const PastOrderDetail = () => {
  const [orders, setOrders] = useState([]);
  const { pathname } = useLocation();
  const history = useHistory();

  useEffect(() => {
    getOrdersListing();

    return () => {};
  }, []);

  const getOrdersListing = () => {
    getRequest(`${getOrders}?offset=0&limit=20&listType=0`)
      .then((res) => {
        if (res.status === 200 && res.data.success) {
          setOrders(res.data.data.ordersFound);
        }
        if (res?.status == 401) {
          // history.replace('/');
          toast(res?.data?.message || res?.err?.message, {
            className: 'themetoast',
          });

          // setInitialGlobalValues();
          setGlobal({ ...global, isAuthenticated: false, user: null });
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
  const details = (order) => {
    history.push(`${pathname}/past-order/${order._id}`);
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
            orders.map((order, index) => {
              return (
                <tr key={index}>
                  <td>{order.merchantName}</td>
                  <td>{order.orderId}</td>
                  <td>{order.totalItems}</td>
                  <td>{order.totalAmount.toFixed(2)}</td>
                  <td>{order.orderDate}</td>
                  <td>
                    <span className="order-status">{order.statusText}</span>
                  </td>
                  <td onClick={() => details(order)} className="order-detailpast">
                    {' '}
                    <span className="order-status">Detail</span>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td>
                <div className="py-3 font-weight-bold" style={{ fontSize: '18px' }}></div>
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

export default PastOrderDetail;
