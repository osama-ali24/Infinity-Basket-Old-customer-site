/* eslint-disable */
import React, { useState, useEffect, useContext, useRef, useCallback } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { ordersDetail,cancelOrder } from '../../globalConstant';
import { getRequest,postRequest } from '../../apiClient';
import { toast } from 'react-toastify';
import { Container, Row, Col, Table, Media } from 'react-bootstrap';
import { AppContext } from '../../global';
import IconLocation from '../../assets/images/icon_location.svg';
import MotorBike from '../../assets/images/icon_motobike.svg';
import { GoogleMap, Marker,  } from '@react-google-maps/api';

const OrderDetail = () => {
  const mapContainerStyle = {
    width: '100%',
    height: '40vh',
    borderRadius: '10px',
    borderColor: 'none',
  };
  // const center = {
  //   lat: 33.684422,
  //   lng: 73.047882,
  // };
  const options = {
    disableDefaultUI: true,
    zoomControl: true,
  };
  const libraries = ['places'];
  const history = useHistory()
  const params = useParams();
  const [addons, setAddOns] = useState('')
  const [detail, setDetail] = useState({});
  const { global, setGlobal, socketConnection, socket, socketResponse, setInitialGlobalValues } = useContext(AppContext);
  const [statusText, setStatusText] = useState('');
  const [driverLocation, setDriverLocation] = useState({
    lat: 0,
    lng: 0,
  });
  const [center, setCenter] = useState({
    lat: 0,
    lng: 0,
  });
  useEffect(() => {
    getOrderDetail();
    return () => {};
  }, []);

  useEffect(() => {
  
    if (socket && detail) {
   

      if (socketResponse?.socket?.resource?.status == 4 || socketResponse?.socket?.resource?.status == 6) {
     
        socket.emit('spStartTracking', { spId: detail.spId });
      }
      // socket.emit('spStartTracking', { spId: detail.spId });

      socket.on('spLocationTracking', (res) => {
      
        setDriverLocation({
          lat: res.socket.resource.lat,
          lng: res.socket.resource.long,
        });
      });
    }
    return () => {
      if (socket) {
        socket.emit('spStopTracking', { spId: detail.spId });
      
        socket.removeListener('spLocationTracking');
      }
    };
  }, [socket, detail, socketResponse]);

const handleCancel = () => {
  setGlobal({...global, loading: true})
  const {orderId} = detail
  postRequest(cancelOrder,{orderId}).then(res => {
    setGlobal({...global, loading: false})

    if(res.status === 200 && res.data.success === 1 ){
      toast(res?.data?.message, {
        className: 'themetoast',
      });
      history.push("/orders")
    }else{
      toast(res?.data?.message || res?.err?.message || "Order did not canclled", {className: 'themetoast',});
    }
    
  }).catch(err => {
    toast(err?.data?.message || "There is some problem in cancelling ther order" , {
      className: 'themetoast',
    });
    setGlobal({...global, loading: false})
    console.log(err)
  })
}

  useEffect(() => {
  
    if (socketResponse) {
      if (socketResponse.socket.resource.status === 3) {
        setStatusText(socketResponse.socket.resource.statusText);
      }
      if (socketResponse.socket.resource.status === 4) {
        setStatusText(socketResponse.socket.resource.statusText);
      }
      if (socketResponse?.socket?.resource?.status === 6) {
        setStatusText(socketResponse.socket.resource.statusText);
      }
      if (socketResponse?.socket?.resource?.status === 7) {
        setStatusText(socketResponse.socket.resource.statusText);
        socket.emit('spStopTracking', { spId: detail.spId });
      }
    }
  }, [socketResponse]);
  const getOrderDetail = () => {
    const sideOpt = []
    getRequest(`${ordersDetail}/${params.id}/details`)
      .then((res) => {
        if (res.status === 200 && res.data.success) {
          res.data.data.orderDetails.products[0]?.sideOptions?.forEach(element => {
            sideOpt.push(element.options)
          })
          const flatSideOptions = sideOpt?.flat()
          setAddOns(flatSideOptions)
          setDetail(res.data.data.orderDetails);
          //  console.log(res.data.data.orderDetails.status)
          setCenter({
            lat: res.data.data.orderDetails.deliveryAddress.lat,
            lng: res.data.data.orderDetails.deliveryAddress.long,
          });
          setStatusText(res.data.data.orderDetails.statusText);
        } 
        if(res?.status == 401){
          // history.replace('/');
          toast(res?.data?.message || res?.err?.message, {
            className: 'themetoast',
          });
          
          setInitialGlobalValues();
          window.location.href='/register-login';
      }
      if (res.status === 200 && res.data.success ==0) {
          toast.error(res.data.message, {
            className: 'themetoast',
          });
        }
      })
      .catch((err) => console.log(err));
  };
  // const { isLoaded, loadError } = useLoadScript({
  //   googleMapsApiKey: "AIzaSyDxjJKwTw2qTzQU_xGdiIYmuy1WTSZL0Yo",
  //   // Add additional library when scripts load
  //   libraries,
  // });
  const mapRef = useRef();
  const onMapLoad = useCallback((map) => {
    mapRef.current = map;
  }, []);
  var opt = []
  return (
    <div className="order-detail">
      <Container className="position-relative">
        <Row className="mb-4">
          <Col xs="12" md="5" lg="7" xlg="7">
          <h4 className="bold d-flex justify-content-center justify-content-md-start mb-3 mb-md-0">Order Details</h4>
          </Col>
          <Col xs="12" md="7" lg="5" xlg="5">
            <Row>
              <Col xs={detail?.status === 1 || detail?.status === 0 ? "6" : "12"} className="d-flex justify-content-center justify-content-md-end"> <span className="order-status-s">{statusText}</span> </Col>
                {detail?.status === 1 || detail?.status === 0 ? 
              <Col xs="6" className="d-flex justify-content-center justify-content-md-end"> 
                <button className="cancel-button bg-danger" onClick={handleCancel}>Cancel Order</button>
              </Col>
                        :    null}
            </Row>
          </Col>
        </Row>
      {/* <span className="order-status-s" style={{ position: 'absolute', right: detail?.status === 1 || detail?.status === 0 ? 240 : 15 }}>
          {statusText}
        </span>

       {detail?.status === 1 || detail?.status === 0 ? <span style={{ position: 'absolute', right: 15 }}>
          <button className="cancel-button bg-danger" onClick={handleCancel}>Cancle Order</button>
        </span> : null} */}
        {/* <section> <h4 className="bold">Order Details</h4> </section> */}
        <section> 
          <h5>Order Tracking</h5>
          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            zoom={12}
            center={center}
            options={options}
            // onClick={onMapClick}
            onLoad={onMapLoad}
          >
            {driverLocation.lat && (
              <Marker
                // position={center}
                icon={MotorBike}
                position={{ lat: driverLocation.lat, lng: driverLocation.lng }}
              />
            )}
            <Marker
              // position={center}
              icon={IconLocation}
              position={{ lat: detail?.deliveryAddress?.lat || 0, lng: detail?.deliveryAddress?.long || 0 }}
            />
          </GoogleMap>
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
                          <Media.Body style={{ alignSelf: 'center', fontFamily: 'DMSans-Medium' }}>{order.name}
                          <br/> 
                        {
                       addons.map((sideOption, index) => {
                         console.log(sideOption)
                              return(
                                <>
                                <span className="addonDetail" >{`${sideOption.option}`}</span>
                              {index < addons.length -1   ?  <span className="addonDetail" >{`, `}</span> : null}
                                </>
                              )           
                          })
                          }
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
                 {/* <tr>
                <td style={{ fontFamily: 'DMSans-Medium' }}>Tip Amount</td>
                <td></td>
                <td style={{ textAlign: 'end', fontFamily: 'DMSans-Medium' }}>
                  {detail?.costBreakDown?.isDeliveryFree ? 'Free' : <span> Rs.{detail?.costBreakDown?.tipAmount?.toFixed(2)}</span>}
                </td>
              </tr> */}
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
                {detail?.costBreakDown?.promoCodeDiscount ?  <span> Rs.{detail?.costBreakDown?.promoCodeDiscount?.toFixed(2)}</span> : 'Rs.0.00' }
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

        {/* <section>
          <h5>Payment Method Details</h5>
          <Row className="m-0">
            <Col xs="12" md="3" className="rounded py-3 border mr-2 mt-3 ">
              <Row className="my-2">
                <Col xs="12" md="12" classsName="pl-5">
                  <div className="text-capitalize mc-text">{detail?.paymentMethod?.brand}</div>
                          <div className="del-address"> **** **** **** {detail?.paymentMethod?.lastFour}</div>
                          <div className="del-address"> Exp {detail?.paymentMethod?.expMonth}/{detail?.paymentMethod?.expYear}</div>
                </Col>
              </Row>
            </Col>
          </Row>
        </section> */}

      { detail?.products ? 
        <section>
        <h5>Rejected Reason</h5>
        <div className="rejected-reason">
          {detail?.products[0]?.rejectedReason}
        </div>
      </section>
      : null
      }

        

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

export default OrderDetail;
