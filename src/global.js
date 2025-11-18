import { createConfigItem } from '@babel/core';
import React, { useState, useContext, useEffect } from 'react';
import { createContext } from 'react';
import socketIOClient from 'socket.io-client';
import { toast } from 'react-toastify';
import { useHistory } from 'react-router-dom';

const AppContext = createContext();
const { Provider } = AppContext;
const AppProvider = ({ children }) => {
  const initial = JSON.parse(localStorage.getItem('infinity'));

  const [global, setGlobal] = useState({
    loading: false,
    isNoDel: false,
    reCalculate: false,
    cart: [],
    catIndex: -1,
    subTotal: 0,
    showCart: true,
    selectedCard: '',
    clearPrevious: false,
    isAuthenticated: initial?.isAuthenticated || false,
    postalAddress: { address: '', lat: 0, lng: 0 },
    deliveryAcLat: '',
    deliveryAcLng: '',
    deliveryAcFullAddress: '',
    pickupAcLat: '',
    pickupAcLng: '',
    pickupAcFullAddress: '',
    user: {},
    selectedMerchantName: '',
  });
  const [socket, setSocket] = useState('');
  const [socketResponse, setSocketResponse] = useState('');
  const history = useHistory();

  useEffect(async () => {
    const data = await localStorage.getItem('infinity');
    if (data) {
      setGlobal(JSON.parse(data));
      socketConnection();
    }
    return () => {
      socket.on('disconnect', () => {
        console.log('socket disconnect');
      });
    };
  }, []);
  const socketConnection = () => {
    const socketConnection = socketIOClient('https://api.myinfinitybasket.com', {
      transports: ['websocket'],
    });

    socketConnection.on('connect', () => {
      console.log('**************************************************');
      console.log('**************************************************');
      console.log('************** Socket Connection *****************');
      console.log('**************************************************');
      console.log('**************************************************');

      setSocket(socketConnection);
    });
    // console.log('**************************************************', socketConnection);
  };
  const socketDisconnect = () => {
    if (socket) {
      socket.disconnect();
      socket.on('disconnect', () => {
        console.log('**************************************************');
        console.log('**************************************************');
        console.log('************** Socket Disconnect *****************');
        console.log('**************************************************');
        console.log('**************************************************');
      });
    }
  };
  const setInitialGlobalValues = () => {
    socketDisconnect();
    setGlobal({
      loading: false,
      cart: [],
      subTotal: 0,
      showCart: true,
      selectedCard: '',
      clearPrevious: false,
      isAuthenticated: false,
      postalAddress: { address: '', lat: 0, lng: 0 },
      user: {},
    });
  };

  const handleNotificationClick = ({ orderId, status }) => {
    let endpoint = status > 6 ? '/orders/past-order/' : '/orders/';
    history.push(`${endpoint}${orderId}`);
  };

  useEffect(() => {
    if (socket) {
      // console.log('***********************global events');
      socket.on('merchantOrderAccepted', (res) => {
        toast.info(res.socket.resource.message, {
          className: 'themetoast',
          onClick: () => handleNotificationClick(res.socket.resource),
        });
      });
      socket.on('merchantOrderAcceptedAndReadyForPickup', (res) => {
        // console.log(res)
        setSocketResponse(res);
        toast.info(res.socket.resource.message, {
          className: 'themetoast',
          onClick: () => handleNotificationClick(res.socket.resource),
        });
      });
      socket.on('merchantOrderCancelled', (res) => {
        // console.log(res)
        setSocketResponse(res);
        toast.info(res.socket.resource.message, {
          className: 'themetoast',
          onClick: () => handleNotificationClick(res.socket.resource),
        });
      });
      socket.on('merchantOrderRejected', (res) => {
        // console.log(res)
        setSocketResponse(res);
        toast.info(res.socket.resource.message, {
          className: 'themetoast',
          onClick: () => handleNotificationClick(res.socket.resource),
        });
      });
      socket.on('spOrderAccept', (res) => {
        // console.log(res)
        setSocketResponse(res);
        toast.info(res.socket.resource.message, {
          className: 'themetoast',
          onClick: () => handleNotificationClick(res.socket.resource),
        });
      });
      socket.on('spOrderCancelled', (res) => {
        // console.log(res)
        setSocketResponse(res);
        toast.info(res.socket.resource.message, {
          className: 'themetoast',
          onClick: () => handleNotificationClick(res.socket.resource),
        });
      });
      socket.on('spOrderReached', (res) => {
        // console.log(res)
        setSocketResponse(res);
        toast.info(res.socket.resource.message, {
          className: 'themetoast',
          onClick: () => handleNotificationClick(res.socket.resource),
        });
      });
      socket.on('spOrderDelivered', (res) => {
        // console.log(res);
        setSocketResponse(res);

        toast.info(res.socket.resource.message, {
          className: 'themetoast',
          onClick: () => handleNotificationClick(res.socket.resource),
        });
      });
      socket.on('merchantOrderTimedOut', (res) => {
        // console.log(res);
        setSocketResponse(res);
        toast.info(res.socket.resource.message, {
          className: 'themetoast',
          onClick: () => handleNotificationClick(res.socket.resource),
        });
      });
    }

    return () => {
      if (socket) {
        socket.removeListener('merchantOrderAccepted');
        socket.removeListener('merchantOrderAcceptedAndReadyForPickup');
        socket.removeListener('merchantOrderCancelled');
        socket.removeListener('spOrderReached');
        socket.removeListener('spOrderDelivered');
        socket.removeListener('spOrderAccept');
        socket.removeListener('spOrderCancelled');
        socket.removeListener('merchantOrderTimedOut');
        socket.removeListener('merchantOrderRejected');
      }
    };
  }, [socket]);

  useEffect(() => {
    // console.log(JSON.parse(localStorage.getItem('infinity')));
    // console.log(global);
    setTimeout(() => {
      // console.log(global);
    }, 2000);
    localStorage.setItem('infinity', JSON.stringify(global));
    return () => {};
  }, [global]);

  return (
    <Provider value={{ global, setGlobal, socket, socketConnection, socketDisconnect, setInitialGlobalValues, socketResponse }}>
      {children}
    </Provider>
  );
};

export { AppContext, AppProvider };
