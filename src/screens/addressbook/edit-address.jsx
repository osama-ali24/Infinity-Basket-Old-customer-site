/* eslint-disable */
import React, { useState, useEffect, useContext } from 'react';
import { useLoadScript } from '@react-google-maps/api';
import { toast } from 'react-toastify';
import { Container, Row, Col } from 'react-bootstrap';
import { postRequest } from '../../apiClient';
import './address.css';
import { AppContext } from '../../global';
import { useHistory } from 'react-router-dom';

import usePlaceAutoComplete, { getGeocode, getLatLng } from 'use-places-autocomplete';
import { Combobox, ComboboxInput, ComboboxPopover, ComboboxList, ComboboxOption } from '@reach/combobox';
import '@reach/combobox/styles.css';
import { editAddress } from '../../globalConstant';
export default function EditAddress({ address, onBack }) {
  const {
    ready,
    value,
    suggestions: { status, data },
    setValue,
  } = usePlaceAutoComplete({
    requestOptions: {
      /* Define search scope here */
    },
    debounce: 300,
  });
  const history = useHistory();
  const { global, setGlobal } = useContext(AppContext);
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [lat, setLat] = useState('');
  const [long, setLng] = useState('');
  const [description, setDescription] = useState('');
  const [country, setCountry] = useState('');

  const [id, setId] = useState('');

  const [streetAddress, setStreetAddress] = useState('');
  const handleAddressUpdate = () => {
    setGlobal({ ...global, loading: true });
    const param = {
      lat,
      long,
      description,
      city,
      country,
      addressId: id,
    };
    postRequest(editAddress, param)
      .then((res) => {
        setGlobal({ ...global, loading: false });
        if (res?.data?.success && res.data.message) {
          toast(res.data.message, {
            className: 'themetoast',
          });
          onBack();
        } else {
          toast(res.data.message || res.err.message || 'some error occured', {
            className: 'themetoast',
          });
        }
      })
      .catch((err) => {
        setGlobal({ ...global, loading: false });
        toast('Failed to update address', {
          className: 'themetoast',
        });
        console.log(err);
      });
  };

  const handleInput = (e) => {
    setValue(e.target.value);
  };

  const getCity = (addressArray) => {
    let city = '';
    for (let i = 0; i < addressArray.length; i++) {
      if (addressArray[i].types[0] && 'administrative_area_level_2' === addressArray[i].types[0]) {
        city = addressArray[i].long_name;
        return city;
      }
    }
  };
  const getCountry = (addressArray) => {
    let country = '';
    for (let i = 0; i < addressArray.length; i++) {
      if (addressArray[i].types[0] && 'country' === addressArray[i].types[0]) {
        country = addressArray[i].long_name;
        return country;
      }
    }
  };
  const handleSelect = async (val) => {
    setValue(val, false);
    try {
      const result = await getGeocode({ address: val });
      const { lat, lng } = await getLatLng(result[0]);
      setLat(lat);
      setLng(lng);
      const city = getCity(result[0].address_components);
      const country = getCountry(result[0].address_components);
      setCity(city);
      setCountry(country);

      setDescription(val);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    console.log('address', address);
    setValue(address?.description, false);
    setLat(address?.lat);
    setLng(address.long);
    setId(address._id);
    setDescription(address.description);
    setCity(address?.city);
    setStreetAddress(address?.description);
    setCountry(address?.country);
  }, []);
  // const libraries = ['places'];
  // const { isLoaded, loadError } = useLoadScript({
  //   googleMapsApiKey: 'AIzaSyDxjJKwTw2qTzQU_xGdiIYmuy1WTSZL0Yo',
  //   Add additional library when scripts load
  //   libraries,
  // });
  return (
    <>
      <Container fluid>
        <Row>
          <Col sm="12" className="text-left">
            <Row className="mt-5">
              <Col>
                <p className="title ">Address Book</p>
              </Col>
            </Row>

            <Row className="pt-0 mt-0">
              <Col className="col-sm-8" md="5">
                <span className="lable">Street Address</span>
                <Combobox onSelect={handleSelect} aria-labelledby="demo">
                  <ComboboxInput value={value} onChange={handleInput} disabled={!ready} className="field" />
                  <ComboboxPopover style={{ border: '1px solid #E1E1E1', borderRadius: '15px' }}>
                    <ComboboxList>
                      {status === 'OK' && data.map(({ place_id, description }) => <ComboboxOption key={place_id} value={description} />)}
                    </ComboboxList>
                  </ComboboxPopover>
                </Combobox>
              </Col>
              <Col xs="12"></Col>
              <Col className="col-sm-8 mt-3" md="5">
                <span className="lable">City</span>
                <br />
                <input type="text" name="FirstName" value={city} className="field" onChange={(e) => setCity(e.target.value)} />
              </Col>
              <Col className="col-sm-8">
                <Row>
                  {/* <Col className="col-sm-6 mt-3">
                    <Row>
                      <Col>
                        <span className="mr-5 lab ">Label as</span>{' '}
                      </Col>
                    </Row>

                    <div className="d-flex mt-3">
                      <button className="homebtnh">
                        <img src="/assets/images/home.svg" alt="home" className="pr-1 imgh img-fluid "></img>
                        Home
                      </button>

                      <button className="homebtn ml-3">
                        <img src="/assets/images/work.svg" alt="home" className="pr-2"></img>
                        Work
                      </button>
                    </div>
                  </Col> */}
                </Row>
              </Col>
            </Row>
            <Row>
              <Col className="col-sm-2">
                <button className="addAddress" onClick={handleAddressUpdate}>
                  Save Changes
                </button>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </>
  );
}
