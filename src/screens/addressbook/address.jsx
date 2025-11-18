/* eslint-disable */
import React, { useState, useContext, useEffect } from 'react';
import { toast } from 'react-toastify';
import { postRequest } from '../../apiClient';
import './address.css';
import { AppContext } from '../../global';
import usePlaceAutoComplete, { getGeocode, getLatLng } from 'use-places-autocomplete';
import { Combobox, ComboboxInput, ComboboxPopover, ComboboxList, ComboboxOption } from '@reach/combobox';
import '@reach/combobox/styles.css';
import { Container, Col, Row } from 'react-bootstrap';
import { useHistory } from 'react-router-dom';

const PlacesAutocomplete = ({ onback }) => {
  const history = useHistory();
  const { global, setGlobal } = useContext(AppContext);
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [lat, setLat] = useState('');
  const [long, setLng] = useState('');
  const [description, setDescription] = useState('');
  const [country, setCountry] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const libraries = ['places'];

  // const { isLoaded, loadError } = useLoadScript({
  //   googleMapsApiKey: "AIzaSyDxjJKwTw2qTzQU_xGdiIYmuy1WTSZL0Yo",
  //   // Add additional library when scripts load
  //   libraries,
  // });

  const {
    ready,
    value,
    suggestions: { status, data },
    setValue,
  } = usePlaceAutoComplete({
    requestOptions: {
      /* Define search scope here */
      componentRestrictions: {
        country: ['pk'],
      },
    },

    googleMaps: {
      setFields: ['formatted_address', 'place_id'],
    },
    debounce: 500,
  });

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
  const handleAdd = () => {
    let body = {
      lat,
      long,
      description,
      city,
      country,
      fullName,
      phoneNumber,
    };
    postRequest('user/address/add', body)
      .then((res) => {
        if (res.data.success) {
          toast(res?.data?.message, {
            className: 'themetoast',
          });
          onback();
        } else {
          toast(res?.data?.message, {
            className: 'themetoast',
          });
        }
      })
      .catch((err) => {
        console.log(err);
        // toast(res?.data?.message);
      });
  };
  return (
    <Container fluid>
      <Row>
        <Col xs="12" sm="9" className="">
          <Row className="mt-5 mb-3">
            <Col>
              <p className="title mb-2">Address Book</p>
            </Col>
          </Row>
          {/* <Row>
        <Col>
          <span className="lable">Full Name</span>
          <br />
          <input
            type="text"
            name="fullName"
            value={fullName}
            className="field"
            onChange={(e) => setFullName(e.target.value)}
          />
        </Col>
      </Row> */}
          <Row>
            <Col className="col-xs-12 col-sm-12 col-md-8 " xs="12">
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
            <Col className="col-xs-12 col-sm-12 col-md-8 mt-3" xs="12">
              <span className="lable">City</span>
              <br />
              <input type="text" name="city" value={city} className="field" onChange={(e) => setCity(e.target.value)} />
            </Col>

            <Col className="col-xs-12 col-sm-12 col-md-8 mt-3">
              <span className="lable">Country</span>
              <br />
              <input type="text" name="country" value={country} className="field" onChange={(e) => setCountry(e.target.value)} />
            </Col>
            <Col className="col-xs-12 col-sm-12 col-md-8 mt-3">
              <span className="lable">Name (Optional)</span>
              <br />
              <input type="text" name="name" value={fullName} className="field" onChange={(e) => setFullName(e.target.value)} />
            </Col>
            <Col className="col-xs-12 col-sm-12 col-md-8 mt-3">
              <span className="lable">Phone Number (Optional)</span>
              <br />
              <input
                type="text"
                name="phoneNumber"
                value={phoneNumber}
                className="field"
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </Col>
          </Row>
          <Row>
            <Col className="col-xs-12 col-sm-6 col-md-4">
              <button className="addAddress" onClick={handleAdd}>
                Add Delivery address
              </button>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default PlacesAutocomplete;
