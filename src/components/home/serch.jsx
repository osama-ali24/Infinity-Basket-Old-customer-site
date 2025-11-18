/* eslint-disable */
import React, { useState, useContext, useEffect, useRef } from 'react';
import { InputGroup, FormControl, Form, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faCompass } from '@fortawesome/free-solid-svg-icons';
import { useHistory } from 'react-router-dom';
import { getRequest, postRequest } from '../../apiClient';
import { postalAddress } from '../../globalConstant';
import { AppContext } from '../../global';
import { toast } from 'react-toastify';
import usePlacesAutocomplete, { getGeocode, getLatLng } from 'use-places-autocomplete';
import { Combobox, ComboboxInput, ComboboxPopover, ComboboxList, ComboboxOption } from '@reach/combobox';
import '@reach/combobox/styles.css';

const Serch = () => {
  let history = useHistory();
  const input1 = useRef();
  const { global, setGlobal , setInitialGlobalValues} = useContext(AppContext);
  const [postCode, setPostCode] = useState('');
  const [address, setAddress] = useState({});
  const [showAddressList, setShowAddressList] = useState(false);
  const myRef = useRef();
  const [location, setLocation] = useState({
    lat: 0,
    lng: 0,
  });
  const {
    ready,
    value,
    suggestions: { status, data },
    setValue,
  } = usePlacesAutocomplete({
    requestOptions: {
      /* Define search scope here */
      componentRestrictions: { country: ['us'] },
      types: ['city'],
    },
    debounce: 500,
  });

  const handleInput = (e) => {
    setValue(e.target.value);
  };

  const handleSelect = (val) => {
    setValue(val, false);

    // Get latitude and longitude via utility functions
    getGeocode({ address: val })
      .then((results) => getLatLng(results[0]))
      .then(({ lat, lng }) => {
        setLocation({
          ...location,
          lat: lat,
          lng: lng,
        });
        setGlobal({
          ...global,
          postalAddress: { address: val, lat: lat, lng: lng },
        });
      })
      .catch((error) => {
        console.log('😱 Error: ', error);
      });
  };
  const searchResult = () => {
    // history.push("/result");

    if (postCode == '') return;
    // setGlobal({ ...global, loading: true });

    getRequest(`${postalAddress}?postCode=${postCode}`).then((res) => {
      // setGlobal({ ...global, loading: false });

      if (res.status == 200 && res.data.success) {
        setAddress(res.data.data.addresses);

        if (res.data.data.addresses.length > 0) {
          setShowAddressList(true);
          setLocation({
            ...location,
            lat: res.data.data.latitude,
            lng: res.data.data.longitude,
          });
        }
      } 
      if(res?.status == 401){
        // history.replace('/');
        toast(res?.data?.message || res?.err?.message, {
          className: 'themetoast',
        });
        
        setInitialGlobalValues();
         window.location.href='/register-login';
    }
    if (res.status === 200 && res.data.success === 0) {
        toast(res.err.message, {
          className: 'themetoast',
        });
      }
    });

    setGlobal({
      ...global,
      postalAddress: { lat: location.lat, lng: location.lng },
    });

    // if(location.lat == 0) return ;
    // history.push("/result");
  };

  const addressSelect = (val) => {
    input1.current.value = val;
    setPostCode(val);
    setShowAddressList(false);
    setGlobal({
      ...global,
      postalAddress: { address: val, lat: location.lat, lng: location.lng },
    });
    history.push("/vendors");
  };
  const renderSuggestions = () => {
    const suggestions = data.map(({ place_id, description }) => (
      <ComboboxOption className="option-res" key={place_id} value={description} />
    ));

    return <>{suggestions}</>;
  };

  useEffect(() => {
    if(postCode.length == 3 || postCode.length == 6 || postCode.length == 7 ){
      searchResult();
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  },[postCode]);
  const handleClickOutside = (e) => {
    if (!myRef.current.contains(e.target)) {
      setShowAddressList(false);
    }
  };
  return (
    <div ref={myRef}>
      <Form
        className="w-100 d-inline-block"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <Form.Row>
          <Col xs="12">
            <InputGroup className=" w-100 position-relative">

              <FormControl
                className="border-right-0 search"
                style={{
                  // padding: "23px",
                  borderRadius: '40px 0 0  40px',
                  position: 'relative',
                  // width: "28vw"
                  // height: "2.08vw"
                }}
                placeholder="Enter your postcode"
                aria-label="search"
                aria-describedby="basic-addon2"
                ref={input1}
                onKeyPress={(event) => {
                  if (event.key === 'Enter') {
                    searchResult();
                  }
                }}
                onChange={(e) => setPostCode(e.target.value)}
                onClick={() => {
                  if (address.length > 0) {
                    setShowAddressList(true);
                  }
                }}
              />
              {address.length > 0 && showAddressList && (
                <div
                  className="auto-address"
                  style={{
                    position: 'absolute',
                    maxHeight: '200px',
                    background: 'white',
                    width: '83%',
                    zIndex: '1000',
                    textAlign: 'left',
                    top: '54px',
                    left: '14px',
                    padding: '5px',
                    borderRadius: '5px',
                    overflow: 'auto',
                  }}
                >
                  <ul className="address-list">
                    {address.map((val, index) => (
                      <li key={index} onClick={() => addressSelect(val)}>
                        {val}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <InputGroup.Append>
                <InputGroup.Text
                  id="basic-addon2"
                  style={{
                    backgroundColor: '#F9B123',
                    padding: '0px 30px 0 30px',
                    borderRadius: '0 25px 25px  0',
                    borderColor: '#F9B123',
                  }}
                  onClick={() => searchResult()}
                >
                  {<img className="img-fluid" src="/assets/images/ico_search_white.svg" alt="ff"></img>}
                </InputGroup.Text>
              </InputGroup.Append>
            </InputGroup>
          </Col>
        </Form.Row>
      </Form>
    </div>
  );
};
export default Serch;
