/* eslint-disable no-unused-vars */
/* eslint-disable no-unused-expressions */
/* eslint-disable no-lone-blocks */
/* eslint-disable */
import { Formik, Form, Field, ErrorMessage, FieldArray } from 'formik';
import React, { useState, useContext, useEffect, useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { customPickup } from '../../schema/custom-pickup-schema';
import DragDrop from './image-upload';
import YourOrder from './your-order';
import { AppContext } from '../../global';
import { useHistory } from 'react-router-dom';
import { getRequest, postRequest, PICTURE } from '../../apiClient';
import { toast } from 'react-toastify';
import { googleDirection, packageSize, customPlaceOrder, imageUpload } from '../../globalConstant';
import PickupAc from './pickupAutocomplete';
import DeliveryAc from './deliveryAutocomplete';
import { useLastLocation } from 'react-router-last-location';
import GoBack from '../common/goBack';

export default function FormikForm() {
  const history = useHistory();
  var tempBacka = '';
  const { location } = history;
  const { state } = location;
  if (state) {
    const { tempBack } = state;
    tempBacka = tempBack;
  }
  const formRef = useRef();

  useEffect(() => {
    setTemp((prevstate) => {
      return { ...prevstate, tempItems: formRef.current.values.itemNames };
    });
  }, [formRef?.current?.values.itemNames, formRef?.current?.values.specialInstruction]);

  const [radioValue, setRadioValue] = useState(tempBacka?.temp?.tempFragile || undefined);

  const { global, setGlobal, setInitialGlobalValues } = useContext(AppContext);
  const [pickupStreetAddress, setPickupStreetAddress] = useState(null);
  const [deliveryStreetAddress, setDeliveryStreetAddress] = useState(null);
  const [pickupLatLng, setPickupLatLng] = useState({ lat: '', lng: '' });
  const [deliveryLatLng, setDeliveryLatLng] = useState({ lat: '', lng: '' });
  const [pickupLat, setPickupLat] = useState();
  const [pickupLng, setPickupLng] = useState();
  const [deliveryLat, setDeliveryLat] = useState();
  const [deliveryLng, setDeliveryLng] = useState();
  const [distance, setDistance] = useState('');
  const [addressType, setAddressType] = useState('');
  const [userCard, setUserCard] = useState([]);
  const [isCard, setIsCard] = useState(false);
  const [activeSize, setActiveSize] = useState('');
  const [sizeCharges, setSizeCharges] = useState(0);
  const [kmCharges, setKmCharges] = useState(0);
  const [subTotal, setSubTotal] = useState(null);
  const [temp, setTemp] = useState({
    tempDeliveryCity: tempBacka?.temp?.tempDeliveryCity,
    tempPickupCity: tempBacka?.temp?.tempPickupCity,
    tempPickupLat: tempBacka?.temp?.tempPickupLat,
    tempPickupLng: tempBacka?.temp?.tempPickupLng,
    tempDeliverLat: tempBacka?.temp?.tempDeliverLat,
    tempDeliverLng: tempBacka?.temp?.tempDeliverLng,
    temPickupAddress: tempBacka?.temp?.temPickupAddress,
    tempDeliveryAddress: tempBacka?.temp?.tempDeliveryAddress,
    tempSize: activeSize ? activeSize : tempBacka?.temp?.tempSize,
    tempInstruction: tempBacka?.temp?.tempInstruction,
    tempFragile: radioValue,
    tempItems: tempBacka?.temp?.tempItems || [],
    tempDistance: tempBacka?.temp?.tempDistance || '',
  });
  useEffect(() => {
    setTemp((prevstate) => {
      return { ...prevstate, tempFragile: radioValue };
    });
  }, [radioValue]);

  useEffect(() => {
    setPickupLatLng({ lat: global.pickupAcLat, lng: global.pickupAcLng });

    formRef?.current?.setFieldValue('pickupLat', global.pickupAcLat);
    formRef?.current?.setFieldValue('pickupCity', global.pickupAcFullAddress);
    formRef?.current?.setFieldValue('pickupAddress', global.pickupAcFullAddress);

    setPickupLat(global.pickupAcLat);
    setTemp((prevstate) => {
      return {
        ...prevstate,
        tempPickupLat: global.pickupAcLat,
        tempPickupLng: global.pickupAcLng,
        temPickupAddress: global.pickupAcFullAddress,
      };
    });

    formRef?.current?.setFieldValue('pickupLng', global.pickupAcLng);
    setPickupLng(global.pickupAcLng);
    setTemp((prevstate) => {
      return { ...prevstate, tempPickupLng: global.pickupAcLng };
    });
    // console.log(history);
  }, [global.pickupAcLat, global.pickupAcLng, global.pickupAcFullAddress]);

  useEffect(() => {
    // console.log(global);
    setDeliveryLatLng({ lat: global.deliveryAcLat, lng: global.deliveryAcLng });

    formRef?.current?.setFieldValue('deliveryLat', global.deliveryAcLat);
    formRef?.current?.setFieldValue('deliveryCity', global.deliveryAcFullAddress);
    formRef?.current?.setFieldValue('deliveryAddress', global.deliveryAcFullAddress);

    setDeliveryLat(global.deliveryAcLat);
    setTemp((prevstate) => {
      return {
        ...prevstate,
        tempDeliverLat: global.deliveryAcLat,
        tempDeliveryLng: global.deliveryAcLng,
        tempDeliveryAddress: global.deliveryAcFullAddress,
      };
    });

    formRef?.current?.setFieldValue('deliveryLng', global.deliveryAcLng);
    setDeliveryLng(global.deliveryAcLng);
    setTemp((prevstate) => {
      return { ...prevstate, tempDeliverLng: global.deliveryAcLng };
    });
  }, [global.deliveryAcLat, global.deliveryAcLng, global.deliveryAcFullAddress]);

  useEffect(() => {
    if (pickupStreetAddress || deliveryStreetAddress || (pickupLat && pickupLng) || (deliveryLat && deliveryLng)) {
      getDir();
    }
  }, [deliveryLat, deliveryLng, pickupLat, pickupLng]);
  const getDir = () => {
    // console.log('dir method running');
    if (pickupLat === '') return;
    // setGlobal({ ...global, loading: true });
    if (!pickupLat && !pickupLng && !deliveryLat && !deliveryLng) {
    }
    // console.log(pickupLat, pickupLng, deliveryLat, deliveryLng, tempBacka);

    getRequest(
      `${googleDirection}?originLat=${pickupLat ? pickupLat : tempBacka?.temp?.tempPickupLat}&originLng=${
        pickupLng ? pickupLng : tempBacka?.temp?.tempPickupLng
      }&destLat=${deliveryLat ? deliveryLat : tempBacka?.temp?.tempDeliverLat}&destLng=${
        deliveryLng ? deliveryLng : tempBacka?.temp?.tempDeliverLng
      }`
    )
      .then((res) => {
        setGlobal({ ...global, loading: false });

        if (res?.status === 200 && res?.data?.success) {
          // console.log('then  ===========>', res);
          if (res.data.data.routes.length) {
            const value = res.data.data.routes[0].legs[0].distance.value;
            const distance = value / 1000;
            getRequest(`${packageSize}?distance=${distance}`)
              .then((res) => {
                if (res?.data?.success) {
                  setKmCharges(res?.data?.data?.chargesPerKm.toFixed(2));
                  setSubTotal(res?.data?.data?.chargesPerKm);
                }
              })
              .catch((err) => {});
            setTemp((prevstate) => {
              return { ...prevstate, tempDistance: distance };
            });
            formRef.current.setFieldValue('distance', distance || tempBacka?.temp?.tempDistance);

            return setDistance(distance);
          }
        }
        if (res?.status == 401) {
          // history.replace('/');
          toast(res?.data?.message || res?.err?.message, {
            className: 'themetoast',
          });

          setInitialGlobalValues();
          window.location.href = '/register-login';
        }
        if (res?.status === 200 && res?.data?.success === 0) {
          // console.log('then 2  ===========>', res);
          let message = '';
          setKmCharges(0);
          message = res.data.message;
          return toast(message, {
            className: 'themetoast',
          });
        }
      })
      .catch((err) => {
        console.log('error ======== >', err);
        setGlobal({ ...global, loading: false });
        toast(err?.data?.message || err?.message || 'error! plz select location again.', {
          className: 'themetoast',
        });
      });
  };
  //Mount
  useEffect(() => {
    const { location } = history;
    const { state, pathname } = location;
    if (!state?.fromPay) {
      setGlobal({
        ...global,
        deliveryAcLat: '',
        deliveryAcLng: '',
        deliveryAcFullAddress: '',
        pickupAcLat: '',
        pickupAcLng: '',
        pickupAcFullAddress: '',
      });
    }

    if (state) {
      const { tempBack } = state;

      setActiveSize(tempBack?.temp.itemSize);
      setActiveSize(tempBack?.temp.tempSize);
      setPickupStreetAddress(tempBack?.temp.temPickupAddress);
      setDeliveryStreetAddress(tempBack?.temp.tempDeliveryAddress);
      setDistance(tempBack?.temp.tempDistance);
      formRef.current.setFieldValue('distance', tempBack?.temp.tempDistance);

      formRef?.current?.setFieldValue('deliveryLat', tempBack?.temp?.tempDeliverLat);
      formRef?.current?.setFieldValue('deliveryLng', tempBack?.temp?.tempDeliverLng);
      formRef?.current?.setFieldValue('deliveryAddress', tempBack?.temp.tempDeliveryAddress);

      formRef?.current?.setFieldValue('pickupLat', tempBack?.temp?.tempPickupLat);
      formRef?.current?.setFieldValue('pickupLng', tempBack?.temp?.tempPickupLng);
      formRef?.current?.setFieldValue('pickupAddress', tempBack?.temp?.temPickupAddress);

      // setPickupLat(tempBack.temp.tempPickupLat);
      // setPickupLng(tempBack.temp.tempPickupLng);
      // setDeliveryLat(tempBack.temp.tempDeliverLat);
      // setDeliveryLng(tempBack.temp.tempDeliverLng);
      formRef?.current?.setFieldValue('itemNames', tempBack?.temp?.tempItems || [{ name: '', image: '' }]);
      if (tempBacka?.temp.temPickupAddress && tempBacka?.temp.tempDeliveryAddress) {
        formRef?.current?.setFieldValue('distance', tempBack?.temp?.tempItems);
        getDir();
      }
    }
    if (tempBacka?.temp?.tempSize) {
      handleSizeChange(formRef.current, tempBacka.temp.tempSize);
    }

    // setGlobal({ ...global, showCart: true });
    getRequest('stripe/user/fetch')
      .then((res) => {
        if (res.data?.success && res.status === 200) {
          const userCardData = res.data.data.customer.cards;

          setUserCard(userCardData);
          if (global.selectedCard) {
            const filter = userCardData.filter((item) => {
              return item._id === global.selectedCard;
            });
            setUserCard(filter);
          }

          if (userCardData.length) {
            setIsCard(true);
          }
          // setGlobal({ ...global, showCart: false });
        }
        //   if(res?.status == 401){
        //     // history.replace('/');
        //     toast(res?.data?.message || res?.err?.message, {
        //       className: 'themetoast',
        //     });

        //     setInitialGlobalValues();
        //     window.location.href='/register-login';
        // }
        if (res.status === 200 && res.data.success === 0) {
          toast(res.data?.message, {
            className: 'themetoast',
          });
        }
      })
      .catch((err) => {
        console.log(err);
        setUserCard([]);
        setIsCard(false);
        // setGlobal({ ...global, showCart: false });
      });
    return () => {
      // formRef?.current?.setFieldValue('deliveryLat', '');
      // formRef?.current?.setFieldValue('deliveryLng', '');
      // formRef?.current?.setFieldValue('deliveryAddress', '');
      // formRef?.current?.setFieldValue('pickupLat', '');
      // formRef?.current?.setFieldValue('pickupLng', '');
      // formRef?.current?.setFieldValue('pickupAddress', '');
      // setGlobal({
      //   ...global,
      //   deliveryAcLat: '',
      //   deliveryAcLng: '',
      //   deliveryAcFullAddress: '',
      //   pickupAcLat: '',
      //   pickupAcLng: '',
      //   pickupAcFullAddress: '',
      // });
      // let loc_data = JSON.parse(localStorage.getItem('infinity'));
      // loc_data.pickupAcFullAddress = '';
      // loc_data.pickupAcLat = '';
      // loc_data.pickupAcLng = '';
      // loc_data.deliveryAcFullAddress = '';
      // loc_data.deliveryAcLat = '';
      // loc_data.deliveryAcLng = '';
      // console.log({ loc_data });
      // localStorage.setItem('infinity', JSON.stringify(loc_data));
    };
  }, []);

  const handleSizeChange = (props, size) => {
    // setGlobal({ ...global, loading: true });
    setSizeCharges(null);
    setTemp((prevstate) => {
      return { ...prevstate, tempSize: size };
    });

    getRequest(`${packageSize}?distance=${temp?.tempDistance ? temp?.tempDistance : distance}`).then((res) => {
      setGlobal({ ...global, loading: false });
      if (res?.status === 200 && res?.data?.success) {
        setGlobal({ ...global, loading: false });
        const kmCharges = res.data.data.chargesPerKm;
        for (let i = 0; i < res.data.data.packageSizes.length; i++) {
          const { charges, _id, name } = res.data.data.packageSizes[i];
          if (name === size) {
            // setKmCharges((prevState) => {
            //   return prevState + charges;
            // });
            if (props?.form?.setFieldValue) {
              props.form.setFieldValue('packageSizeId', _id);
              props.form.setFieldValue('distance', tempBacka?.temp?.tempDistance || distance);
            } else {
              props.setFieldValue('packageSizeId', _id);
              props.setFieldValue('distance', tempBacka?.temp?.tempDistance || distance);
            }
            const subTotal = kmCharges + charges;
            setTimeout(() => {
              setKmCharges(subTotal.toFixed(2));
              setSizeCharges(subTotal.toFixed(2));
              setSubTotal(subTotal.toFixed(2));
            }, 500);

            break;
          }
        }
      }
      if (res?.status == 401) {
        // history.replace('/');
        toast(res?.data?.message || res?.err?.message, {
          className: 'themetoast',
        });

        setInitialGlobalValues();
        window.location.href = '/register-login';
      }
      if (res.status === 200 && res.data.success === 0) {
        console.log(res.err.message);
        setGlobal({ ...global, loading: false });
        toast(res?.err?.message || 'error! plz select size again', {
          className: 'themetoast',
        });
      }
    });
  };
  const activeSizeText = () => {
    if (activeSize === 'Small') return <span className="sizeText">Fits in Backpack on a Bike.</span>;
    if (activeSize === 'Medium') return <span className="sizeText">1-2 Seat Spaces in a Car.</span>;
    if (activeSize === 'Large') return <span className="sizeText">Back Seat of a Minivan/Pickup Truck.</span>;
    if (activeSize === 'X-Large') return <span className="sizeText">Back of a Full Size Van.</span>;
    if (activeSize === 'Huge') return <span className="sizeText">Back of a Truck.</span>;
  };
  const handleLatLngChange = (latlng, props) => {
    if (addressType === 'pickup') {
      setPickupLatLng({ lat: latlng.lat, lng: latlng.lng });
      props.setFieldValue('pickupLat', latlng.lat);
      setPickupLat(latlng.lat);
      setTemp((prevstate) => {
        return { ...prevstate, tempPickupLat: latlng.lat };
      });

      props.setFieldValue('pickupLng', latlng.lng);
      setPickupLng(latlng.lng);
      setTemp((prevstate) => {
        return { ...prevstate, tempPickupLng: latlng.lng };
      });
    }

    if (addressType === 'delivery') {
      setDeliveryLatLng({ lat: latlng.lat, lng: latlng.lng });

      props.setFieldValue('deliveryLat', latlng.lat);
      setDeliveryLat(latlng.lat);
      setTemp((prevstate) => {
        return { ...prevstate, tempDeliverLat: latlng.lat };
      });

      props.setFieldValue('deliveryLng', latlng.lng);
      setDeliveryLng(latlng.lng);
      setTemp((prevstate) => {
        return { ...prevstate, tempDeliverLng: latlng.lng };
      });
    }
  };

  return (
    <>
      <Container className="my-5">
        <Row className="mb-3">
          <Col>
            <GoBack></GoBack>
          </Col>
        </Row>
        <Row>
          <Col xs="12" className="text-start">
            <p className="title pb-4 pl-0">Delivery Service</p>
          </Col>
          <Col xs="12" style={{ color: '#979797' }}>
            <p className="py-2 pickupInst">Add your Delivery service details</p>
          </Col>
        </Row>
        <Row>
          <Col className="pr-sm-5" sm="12">
            <Formik
              innerRef={formRef}
              values
              autocomplete="off"
              initialValues={{
                pickupCity: tempBacka?.temp?.tempPickupCity || '',
                deliveryCity: tempBacka?.temp?.tempDeliveryCity || '',
                specialInstruction: tempBacka?.temp?.tempInstruction || '',
                itemNames: [{ name: '', image: '' }],
                size: tempBacka?.temp?.tempSize || '',
                fragile: tempBacka?.temp?.tempFragile === 'yes' ? 1 : tempBacka?.temp?.tempFragile === 'no' ? 0 : undefined,
                pickupLat: tempBacka?.temp?.tempPickupLat || '',
                pickupLng: tempBacka?.temp?.tempPickupLng || '',
                deliveryLat: tempBacka?.temp?.tempDeliverLat || '',
                deliveryLng: tempBacka?.temp?.tempDeliverLng || '',
                pickupAddress: tempBacka?.temp?.temPickupAddress || '',
                deliveryAddress: tempBacka?.temp?.tempDeliveryAddress || '',
                packageSizeId: '',
                distance: tempBacka?.temp?.tempDistance || distance,
              }}
              validationSchema={customPickup}
              onSubmit={(values, { setSubmitting, resetForm }) => {
                setGlobal({ ...global, loading: true });
                postRequest(customPlaceOrder, {
                  deliveryAddress: values.deliveryAddress,
                  deliveryCity: values.deliveryCity,
                  deliveryLat: values.deliveryLat,
                  deliveryLong: values.deliveryLng,
                  distance: values.distance,
                  isFragile: values.fragile === '1' ? true : false,
                  orderNote: values.specialInstruction,
                  packageSizeId: values.packageSizeId,
                  pickUpAddress: values.pickupAddress,
                  pickUpCity: values.pickupCity,
                  pickUpItems: values.itemNames,
                  pickUpLat: values.pickupLat,
                  pickUpLong: values.pickupLng,
                })
                  .then((res) => {
                    setGlobal({ ...global, loading: false });
                    if (res.status === 200 && res.data.success) {
                      setGlobal({ ...global, loading: false });
                      setTimeout(() => {
                        history.push('/orders');
                      }, 1000);

                      setPickupStreetAddress('');
                      setDeliveryStreetAddress('');
                      setGlobal({
                        ...global,
                        pickupAcLat: '',
                        pickupAcLng: '',
                        pickupAcFullAddress: '',
                        deliveryAcLat: '',
                        deliveryAcLng: '',
                        deliveryAcFullAddress: '',
                      });

                      setActiveSize('');
                      setKmCharges('');
                      setSizeCharges('');
                      resetForm();
                    }
                    if (res?.status == 401) {
                      setGlobal({ ...global, loading: false });
                      // history.replace('/');
                      toast(res?.data?.message || res?.err?.message, {
                        className: 'themetoast',
                      });

                      setInitialGlobalValues();
                      window.location.href = '/register-login';
                    } else {
                      setGlobal({ ...global, loading: false });
                      toast(res.data.message || 'Failed to create order', {
                        className: 'themetoast',
                      });
                    }
                  })
                  .catch((err) => {
                    setGlobal({ ...global, loading: false });
                    toast('Failed to create order', {
                      className: 'themetoast',
                    });
                  });
              }}
            >
              {(props) => {
                // console.log(props);
                return (
                  <Form>
                    <Row>
                      <Col xs="12" sm="12" md="12" lg="6">
                        {/* <Accordion>
                          <Row>
                            <Col xs="12">
                              <span className="adress-label  pl-2">Pickup Address</span>
                              <Accordion.Toggle as={Button} variant="link" eventKey="0" className="acc p-0">
                                <Field
                                  readOnly
                                  type="text"
                                  name="pickupStreetAddress"
                                  placeholder="Street
                                  Address"
                                  style={{ cursor: 'pointer' }}
                                  className="customInuput "
                                  onClick={() => setAddressType('pickup')}
                                  value={pickupStreetAddress}
                                />
                                <ErrorMessage className="text-danger ErrorMessage1 " component="div" name="pickupAddress" />
                              </Accordion.Toggle>

                              <Accordion.Collapse eventKey="0">
                                <Map
                                  latLngChange={(latlng) => {
                                    handleLatLngChange(latlng, props);
                                  }}
                                  streetChange={({ street, address }) => {
                                    handleStreetChange(street, address, props);
                                  }}
                                  townChange={(city) => {
                                    handleCityChange(city, props);
                                  }}
                                  postalCodeChange={(postalCode) => handlePostCodeChange(postalCode, props)}
                                />
                              </Accordion.Collapse>
                            </Col>
                            <div className=" mb-3 acc">
                            

                              <Col xs="12">
                                <span className="adress-label pl-2">Delivery Address</span>
                                <Accordion.Toggle as={Button} variant="link" eventKey="1" className="w-100 p-0">
                                  <Field
                                    readOnly
                                    value={deliveryStreetAddress}
                                    type="text"
                                    name="deliveryStreetAddress"
                                    placeholder="Street Address"
                                    className="customInuput"
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => setAddressType('delivery')}
                                  />
                                  <ErrorMessage className="text-danger ErrorMessage1" component="div" name="deliveryAddress" />
                                </Accordion.Toggle>

                                <Accordion.Collapse eventKey="1">
                                  <Map
                                    latLngChange={(latlng) => {
                                      handleLatLngChange(latlng, props);
                                    }}
                                    streetChange={({ street, address }) => {
                                      handleStreetChange(street, address, props);
                                    }}
                                    townChange={(city) => {
                                      handleCityChange(city, props);
                                    }}
                                    postalCodeChange={(postalCode) => handlePostCodeChange(postalCode, props)}
                                  />
                                </Accordion.Collapse>
                              </Col>
                            </div>
                          </Row>
                        </Accordion> */}
                        <span className="adress-label pl-2 ">Pickup Address</span>
                        <PickupAc tempAddress={tempBacka?.temp?.temPickupAddress}></PickupAc>
                        <ErrorMessage className="text-danger ErrorMessage1 " component="div" name="pickupAddress" />
                        {/* <div className="ErrorMessage1 text-danger">{props.errors.pickupAddress}</div> */}
                        <span className="adress-label pl-2 ">Delivery Address</span>
                        <DeliveryAc tempAddress={tempBacka?.temp?.tempDeliveryAddress}></DeliveryAc>
                        <ErrorMessage className="text-danger ErrorMessage1" component="div" name="deliveryAddress" />
                        {/* <div className="ErrorMessage1 text-danger">{props.errors.deliveryAddress}</div> */}

                        <span className="adress-label pl-2 ">Item Name</span>
                        <FieldArray
                          name="itemNames"
                          render={(arrayHelpers) => (
                            <div>
                              {props?.values?.itemNames && props?.values?.itemNames?.length > 0 ? (
                                props?.values?.itemNames.map((item, index) => (
                                  <div key={index}>
                                    <Field
                                      className="customInuput"
                                      name={`itemNames.${index}.name`}
                                      placeholder="Enter item name"
                                      onChange={(e) => {
                                        const oldItems = props.values.itemNames;
                                        oldItems[index].name = e.target.value;
                                        props.setFieldValue('itemNames', oldItems);
                                        setTemp((prevstate) => {
                                          return {
                                            ...prevstate,
                                            tempItems: oldItems,
                                          };
                                        });
                                      }}
                                    />
                                    <ErrorMessage component="div" className="text-danger ErrorMessage1" name={`itemNames.${index}.name`} />
                                    <DragDrop
                                      pro={props}
                                      tempPic={tempBacka?.temp?.tempItems[index]?.image}
                                      name={`itemNames.${index}.image`}
                                      onUpload={(path) => {
                                        // setGlobal({ ...global, loading: true });
                                        PICTURE(imageUpload, path).then((res) => {
                                          // setGlobal({
                                          //   ...global,
                                          //   loading: false,
                                          // });
                                          if (res.status === 200 && res.data.success) {
                                            const oldItems = props.values.itemNames;

                                            oldItems[index].image = res.data.data.url;
                                            props.setFieldValue('itemNames', oldItems);
                                            setTemp((prevstate) => {
                                              return {
                                                ...prevstate,
                                                tempItems: oldItems,
                                              };
                                            });
                                          } else {
                                            // setGlobal({
                                            //   ...global,
                                            //   loading: false,
                                            // });
                                            toast('image failed to upload.', {
                                              className: 'themetoast',
                                            });
                                          }
                                        });
                                      }}
                                    />

                                    <Row>
                                      <Col sm="6">
                                        {index + 1 === props.values.itemNames.length ? (
                                          <button
                                            className="addItems mb-4"
                                            type="button"
                                            onClick={() =>
                                              arrayHelpers.push({
                                                name: '',
                                                image: '',
                                              })
                                            } // insert an empty string at a position
                                          >
                                            <span className="imgUpText ai">Add another item</span>
                                          </button>
                                        ) : null}
                                      </Col>
                                      <Col sm="6" className="text-right">
                                        {index !== 0 ? (
                                          <button
                                            className="removeItem mr-2"
                                            type="button"
                                            onClick={() => arrayHelpers.remove(index)} // remove a friend from the list
                                          >
                                            Remove Item
                                          </button>
                                        ) : null}
                                      </Col>
                                    </Row>
                                  </div>
                                ))
                              ) : (
                                <button type="button" onClick={() => arrayHelpers.push('')}>
                                  {/* show this when user has removed all friends from the list */}
                                  Add a friend
                                </button>
                              )}
                            </div>
                          )}
                        />
                        <ErrorMessage className="text-danger ErrorMessage1" component="div" name="itemNames" />
                        {/* <div className="ErrorMessage1 text-danger">{props.errors.itemNames}</div> */}
                        <span className="adress-label pl-2">Special Instructions</span>
                        <Field
                          name="specialInstruction"
                          className="si"
                          placeholder="Describe your instructions here…"
                          component="textarea"
                          rows="3"
                          onChange={(e) => {
                            props.setFieldValue('specialInstruction', e.target.value);
                            setTemp((prevstate) => {
                              return {
                                ...prevstate,
                                tempInstruction: e.target.value,
                              };
                            });
                          }}
                        />
                        <ErrorMessage component="div" className="text-danger" name="specialInstruction" />

                        <p className="di">Delivery item size</p>
                        <Row className="justify-content-between">
                          <Col xs="auto" sm="auto" md="auto">
                            <Field
                              type="radio"
                              name="size"
                              component={(props) => {
                                return (
                                  <Container
                                    {...props}
                                    onClick={() => {
                                      setActiveSize('Small');
                                      props.form.setFieldValue('size', 'small');
                                      handleSizeChange(props, 'Small');
                                    }}
                                    className={
                                      activeSize && activeSize === 'Small'
                                        ? 'activesize itemSize sizeBorder'
                                        : 'noActivesize itemSize sizeBorder'
                                    }
                                  >
                                    <Row className="text-center">
                                      <Col xs="12" className="align-self-center  align-items-center ">
                                        <img
                                          src={activeSize === 'Small' ? '/assets/images/small-white.svg' : '/assets/images/small-green.svg'}
                                          className=" smalimg pt-2 "
                                          alt="sea"
                                        ></img>
                                      </Col>

                                      <Col xs="12" className="align-self-center align-items-center ">
                                        <span className="align-self-center item-size-text">Small</span>
                                      </Col>
                                    </Row>
                                  </Container>
                                );
                              }}
                            />
                          </Col>

                          <Col xs="auto" sm="auto" md="auto">
                            <Field
                              type="radio"
                              name="size"
                              component={(props) => {
                                return (
                                  <Container
                                    {...props}
                                    onClick={() => {
                                      setActiveSize('Medium');
                                      props.form.setFieldValue('size', 'medium');
                                      handleSizeChange(props, 'Medium');
                                    }}
                                    className={
                                      activeSize && activeSize === 'Medium'
                                        ? 'activesize itemSize  sizeBorder'
                                        : 'noActivesize itemSize   sizeBorder'
                                    }
                                  >
                                    <Row className="text-center">
                                      <Col xs="12" className="align-self-center  align-items-center ">
                                        <img
                                          src={
                                            activeSize === 'Medium' ? '/assets/images/medium-white.svg' : '/assets/images/medium-green.svg'
                                          }
                                          className="img-fluid pt-2 "
                                          alt="sea"
                                        ></img>
                                      </Col>

                                      <Col xs="12" className="align-self-center  align-items-center ">
                                        <span className="align-self-center item-size-text">Medium</span>
                                      </Col>
                                    </Row>
                                  </Container>
                                );
                              }}
                            />
                          </Col>
                          <Col xs="auto" sm="auto" md="auto">
                            <Field
                              type="radio"
                              name="size"
                              component={(props) => {
                                return (
                                  <Container
                                    {...props}
                                    onClick={() => {
                                      setActiveSize('Large');
                                      props.form.setFieldValue('size', 'large');
                                      handleSizeChange(props, 'Large');
                                    }}
                                    className={
                                      activeSize && activeSize === 'Large'
                                        ? 'activesize itemSize sizeBorder'
                                        : 'noActivesize itemSize sizeBorder'
                                    }
                                  >
                                    <Row className="text-center">
                                      <Col xs="12" className="align-self-center  align-items-center ">
                                        <img
                                          src={activeSize === 'Large' ? '/assets/images/large-white.svg' : '/assets/images/large-green.svg'}
                                          className="img-fluid pt-2"
                                          alt="sea"
                                        ></img>
                                      </Col>
                                      <Col xs="12" className="align-self-center align-items-center">
                                        <span className="align-self-center item-size-text">Large</span>
                                      </Col>
                                    </Row>
                                  </Container>
                                );
                              }}
                            />
                          </Col>
                          <Col xs="auto" sm="auto" md="auto">
                            <Field
                              type="radio"
                              name="size"
                              component={(props) => {
                                return (
                                  <Container
                                    id="dddd"
                                    onClick={() => {
                                      setActiveSize('X-Large');
                                      props.form.setFieldValue('size', 'x-large');
                                      handleSizeChange(props, 'X-Large');
                                    }}
                                    className={
                                      activeSize && activeSize === 'X-Large'
                                        ? 'activesize itemSize sizeBorder'
                                        : 'noActivesize itemSize sizeBorder'
                                    }
                                  >
                                    <Row className="text-center ">
                                      <Col xs="12" className="align-self-center align-items-center">
                                        <img
                                          src={
                                            activeSize === 'X-Large' ? '/assets/images/xlarge-white.svg' : '/assets/images/xlarge-green.svg'
                                          }
                                          className="img-fluid pt-2 "
                                          alt="sea"
                                        ></img>
                                      </Col>
                                      <Col xs="12" className="align-self-center align-items-center ">
                                        <span className="align-self-center text-justify item-size-text">Xlarge</span>
                                      </Col>
                                    </Row>
                                  </Container>
                                );
                              }}
                            />
                          </Col>
                          <Col xs="auto" sm="auto" md="auto">
                            <Field
                              type="radio"
                              name="size"
                              component={(props) => {
                                return (
                                  <Container
                                    onClick={() => {
                                      setActiveSize('Huge');
                                      props.form.setFieldValue('size', 'huge');
                                      handleSizeChange(props, 'Huge');
                                    }}
                                    className={
                                      activeSize && activeSize === 'Huge'
                                        ? 'activesize  itemSize sizeBorder'
                                        : 'noActivesize lastSize itemSize sizeBorder'
                                    }
                                  >
                                    <Row className="text-center ">
                                      <Col xs="12" className="align-self-center  align-items-center ">
                                        <img
                                          src={activeSize === 'Huge' ? '/assets/images/huge-white.svg' : '/assets/images/huge-green.svg'}
                                          className="img-fluid pt-2 text-center"
                                          alt="sea"
                                        ></img>
                                      </Col>
                                      <Col xs="12" className="align-self-center align-items-center ">
                                        <span className="align-self-center item-size-text">Huge</span>
                                      </Col>
                                    </Row>
                                  </Container>
                                );
                              }}
                            />
                          </Col>
                          <Col xs="12">
                            <ErrorMessage className="text-danger pl-1 ErrorMessage1" component="div" name="size" />
                          </Col>
                        </Row>
                        <Row>
                          <Col className="text-center mt-3">
                            <p>{activeSizeText()}</p>
                          </Col>
                        </Row>
                        <Row className="mt-3 mb-3">
                          <Col sx="12">
                            <div id="my-radio-group">Is your pickup fragile?</div>
                          </Col>
                          <Col xs="12">
                            <div role="group" className="rb-fragile-div" aria-labelledby="my-radio-group">
                              <div className="rb-fragile">
                                <Field
                                  type="radio"
                                  name="fragile"
                                  className="fragile"
                                  checked={
                                    tempBacka?.temp?.tempFragile && tempBacka.temp.tempFragile === 'yes' ? true : radioValue === 'yes'
                                  }
                                  onChange={() => {
                                    setRadioValue('yes');

                                    props.setFieldValue('fragile', 1);
                                  }}
                                />

                                <span className="pl-2">Yes</span>
                              </div>

                              <div className="rb-fragile">
                                <Field
                                  type="radio"
                                  name="fragile"
                                  className="fragile"
                                  checked={tempBacka?.temp?.tempFragile && tempBacka.temp.tempFragile === 'no' ? true : radioValue === 'no'}
                                  onChange={() => {
                                    setRadioValue('no');
                                    props.setFieldValue('fragile', 0);
                                  }}
                                />
                                <span className="pl-2">No</span>
                              </div>
                            </div>
                          </Col>
                          <Col xs="12">
                            <ErrorMessage className="text-danger pl-1 ml-0 mt-1 ErrorMessage1" component="div" name="fragile" />
                          </Col>
                        </Row>
                      </Col>
                      <Col className="pl-sm-5" xs="12" sm="12" md="12" lg="6">
                        <YourOrder
                          btnTxt="Confirm Delivery"
                          submitForm={props}
                          distance={distance}
                          subTotal={subTotal}
                          sizeCharges={sizeCharges}
                          kmCharges={kmCharges}
                          isCard={isCard}
                          userCardData={userCard}
                          temp={temp}
                        />
                      </Col>
                    </Row>
                  </Form>
                );
              }}
            </Formik>
          </Col>
        </Row>
      </Container>
    </>
  );
}
