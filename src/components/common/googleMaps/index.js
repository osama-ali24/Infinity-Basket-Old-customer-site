/* eslint-disable */
import React, { useState, useCallback, useRef, useContext, useEffect } from 'react';
import Geocode from 'react-geocode';
import { AppContext } from '../../../global';
import './maps.css';
import { useLoadScript, GoogleMap, Marker, InfoWindow, StreetViewPanorama } from '@react-google-maps/api';
import usePlaceAutoComplete, { getGeocode, getLatLng } from 'use-places-autocomplete';
import { Combobox, ComboboxInput, ComboboxPopover, ComboboxList, ComboboxOption } from '@reach/combobox';

const libraries = ['places'];
const mapContainerStyle = {
  width: '100%',
  height: '40vh',
  borderRadius: '30px',
};
// const center = {
//   lat: 33.684422,
//   lng: 73.047882,
// };
const options = {
  disableDefaultUI: true,
  zoomControl: true,
};
Geocode.setApiKey('AIzaSyDxjJKwTw2qTzQU_xGdiIYmuy1WTSZL0Yo');
export default function Map({ streetChange, townChange, postalCodeChange, latLngChange }) {
  const [marker, setMarker] = useState({ lat: '', lng: '' });
  const [selected, setSelcected] = useState(null);
  const [location, setLocation] = useState(null);
  const [street, setStreet] = useState({ street: '', address: '' });
  const [town, setTown] = useState(null);
  const [latlng, setLatLng] = useState({ lat: '', lng: '' });
  const [postalCode, setPostalCode] = useState(null);
  const [center, setCenter] = useState({ lat: 33.6844, lng: 73.0479 });
  const [currentLocation, setCurrentLocation] = useState('');
  const [currentLocLat, setCurrentLocLat] = useState('');
  const [currentLocLng, setCurrentLocLng] = useState('');
  useEffect(() => {
 
  }, [street]);
  useEffect(() => {
    streetChange(street);
    latLngChange(latlng);
    townChange(town);
    postalCodeChange(postalCode);
  }, [street, town, postalCode, latlng]);
  // const { isLoaded, loadError } = useLoadScript({
  //   googleMapsApiKey: "AIzaSyDxjJKwTw2qTzQU_xGdiIYmuy1WTSZL0Yo",
  //   // Add additional library when scripts load
  //   libraries,
  // });
  const onMapClick = useCallback((evt) => {

    setCenter({ lat: evt.latLng.lat(), lng: evt.latLng.lng() });
  }, []);

  const mapRef = useRef();
  const onMapLoad = useCallback((map) => {
    mapRef.current = map;
  }, []);

  const panTo = useCallback(({ lat, lng }, street, town, postalCode, address) => {
    console.log('pan to func ===> ', {
      lat,
      lng,
      street,
      town,
      postalCode,
      address,
    });
    mapRef.current.panTo({ lat, lng });
    mapRef.current.setZoom(16);
    setLocation({ lat, lng });
    setStreet({ street: street, address: address });
    setTown(town);
    setPostalCode(postalCode);
    setLatLng({ lat: lat, lng: lng });
  }, []);

  // if (loadError) return "Error loading maps.";
  // if (!isLoaded) return "Loading Mpas";
  return (
    <>
      <div className="mapdiv">
        <Search
          panTo={panTo}
          setCenter={setCenter}
          currentLocation={currentLocation}
          currentLocLat={currentLocLat}
          currentLocLng={currentLocLng}
        />
        <Locate
          panTo={panTo}
          setCenter={setCenter}
          setCurrentLocation={setCurrentLocation}
          setCurrentLocLat={setCurrentLocLat}
          setCurrentLocLng={setCurrentLocLng}
        />

        <GoogleMap mapContainerStyle={mapContainerStyle} zoom={8} center={center} options={options} onClick={onMapClick} onLoad={onMapLoad}>
          <Marker
            position={center}
            onClick={() => {
            
              setSelcected(center);
            }}
          />
          {selected ? (
            <InfoWindow
              position={{ lat: selected.lat, lng: selected.lng }}
              onCloseClick={() => {
                setSelcected(null);
              }}
            >
              <p>Your Address</p>
            </InfoWindow>
          ) : null}
        </GoogleMap>
      </div>
    </>
  );
}

const locatinError = () => {
  alert('Problem in geitng location');
};

function Locate({ panTo, setCenter, setCurrentLocation, setCurrentLocLng, setCurrentLocLat }) {
  let setStreet = '';
  let town = '';
  let postalCode = '';
  const getCity = (addressArray) => {
   
    let city = '';
    for (let i = 0; i < addressArray.length; i++) {
      if (addressArray[i].types[0] && 'administrative_area_level_2' === addressArray[i].types[0]) {
        city = addressArray[i].long_name;
        return city;
      }
    }
  };
  const getArea = (addressArray) => {
    let area = '';
    for (let i = 0; i < addressArray.length; i++) {
      if (addressArray[i].types[0]) {
        for (let j = 0; j < addressArray[i].types.length; j++) {
          if ('sublocality_level_1' === addressArray[i].types[j] || 'locality' === addressArray[i].types[j]) {
            area = addressArray[i].long_name;
            return area;
          }
        }
      }
    }
  };
  return (
    <button
      className="locate"
      onClick={() => {
        navigator.geolocation.getCurrentPosition((position) => {
        
          Geocode.fromLatLng(position.coords.latitude, position.coords.longitude).then(
            (response) => {
              const address = response.results[0].formatted_address;
         
              setCurrentLocation(address);
            },
            (error) => {
              console.error(error);
            }
          );
          // try {
          
          //   const result = await getGeocode({ position });
        
          //   const { lat, lng } = await getLatLng(result[0]);
          //  
         
          //   const city = getCity(result[0].address_components);
          //   town = city;
          
          
          //   result[0].address_components.map((add) => {
          //     if (add.types.includes("street_number")) {
          //       setStreet += add.long_name;
          //     }
          //     if (add.types.includes("route")) {
          //       setStreet += add.long_name;
          //     }
          //     if (add.types.includes("postal_code")) {
          //       postalCode = add.long_name;
          //     } else {
          //       postalCode = "0000";
          //     }
          //   });
          //   if (setStreet === "") {
          //     const area = getArea(result[0].address_components);
          //     setStreet = area;
          //   }
          
          //   panTo({ lat, lng }, setStreet, town, postalCode);
          // } catch (error) {
          //   console.log(error);
          // }
          // setCenter({
          //   lat: position.coords.latitude,
          //   lng: position.coords.longitude,
          // });
          // panTo({
          //   lat: position.coords.latitude,
          //   lng: position.coords.longitude,
          // });

          // <Marker
          //   position={{
          //     lat: position.coords.latitude,
          //     lng: position.coords.longitude,
          //   }}
          // />;
          setCurrentLocLat(position.coords.latitude);
          setCurrentLocLng(position.coords.longitude);
        }, locatinError);
      }}
    >
      <img src="/assets/images/my-location.svg" alt="location"></img>
    </button>
  );
}

function Search({ panTo, currentLocation, currentLocLat, currentLocLng, setCenter }) {
  let setStreet = '';
  let town = '';
  let postalCode = '';

  const {
    ready,
    value,
    suggestions: { status, data },
    setValue,
    clearSuggestions,
  } = usePlaceAutoComplete({
    requestOptions: {
      lat: () => 33.684422,
      lng: () => 73.047882,
      // Search for certain radius area
      // radius: 10000,
      componentRestrictions: { country: ['us'] },
      debounce:3000,

    },
  });
  const getCity = (addressArray) => {

    let city = '';
    for (let i = 0; i < addressArray.length; i++) {
      if (addressArray[i].types[0] && 'administrative_area_level_2' === addressArray[i].types[0]) {
        city = addressArray[i].long_name;
        return city;
      }
    }
  };
  const getArea = (addressArray) => {
    let area = '';
    for (let i = 0; i < addressArray.length; i++) {
      if (addressArray[i].types[0]) {
        for (let j = 0; j < addressArray[i].types.length; j++) {
          if ('sublocality_level_1' === addressArray[i].types[j] || 'locality' === addressArray[i].types[j]) {
            area = addressArray[i].long_name;
            return area;
          }
        }
      }
    }
  };
  useEffect(() => {
    
    if (currentLocation) {
      setValue(currentLocation, false);
      clearSuggestions();
      panTo(
        {
          lat: currentLocLat,
          lng: currentLocLng,
        },
        currentLocation,
        'isb',
        '0000',
        currentLocation
      );
      setCenter({
        lat: currentLocLat,
        lng: currentLocLng,
      });
    }
  }, [currentLocation, currentLocLat]);

  return (
    <div className=" ">
      <Combobox
        onSelect={async (address) => {
          setValue(address, false);
          clearSuggestions();
          try {
            const result = await getGeocode({ address });
            const { lat, lng } = await getLatLng(result[0]);

            const city = getCity(result[0].address_components);
            town = city;

            result[0].address_components.map((add) => {
              if (add.types.includes('street_number')) {
                setStreet += add.long_name;
              }
              if (add.types.includes('route')) {
                setStreet += add.long_name;
              }
              if (add.types.includes('postal_code')) {
                postalCode = add.long_name;
              } else {
                postalCode = '0000';
              }
            });
            if (setStreet === '') {
              const area = getArea(result[0].address_components);
              setStreet = area;
            }

            panTo({ lat, lng }, setStreet, town, postalCode, address);
            setCenter({
              lat: lat,
              lng: lng,
            });
          } catch (error) {
            console.log("error", error);
          }
         
        }}
      >
        <ComboboxInput
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
          }}
          disabled={!ready}
          className="mapSearch"
          placeholder="Enter Your Address"
        />
        <ComboboxPopover className="popover">
          <ComboboxList>
            {status === 'OK' &&
              data.map(({ id, description }) => {
              
                return <ComboboxOption key={id} value={description} className="list" />;
              })}
          </ComboboxList>
        </ComboboxPopover>
      </Combobox>
    </div>
  );
}
