import GoogleMapReact from 'google-map-react';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import { useHistory } from 'react-router';
import { toast } from 'react-toastify';
import { postRequest } from '../../apiClient';
import { merchantProducts } from '../../globalConstant';
import Marker from './Marker';
import './index.css';
import { useDebounce } from '../../hooks/index';
import moment from 'moment-timezone';
const FindStorePage = () => {
  const history = useHistory();
  const [center, setCenter] = useState({
    lat: 33.6275527,
    lng: 73.0598621,
  });

  const [merchantsInfo, setMerchantsInfo] = useState({});
  const [latLong, setLatLong] = useState(undefined);
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchTerm = useDebounce(searchQuery, 500);
  const mapRef = useRef();
  const onMapLoad = useCallback((map) => {
    mapRef.current = map;
  }, []);

  useEffect(() => {
    getMyLocation();
  }, []);

  useEffect(() => {
    if (!latLong) return;
    const init = async () => {
      try {
        let params = {
          timeZone: moment.tz.guess(),
          lat: latLong.latitude,
          long: latLong.longitude,
          merchantName: debouncedSearchTerm,
        };
        let {
          data: { message, success, data },
        } = await postRequest(`${merchantProducts}`, params);
        if (success) {
          setCenter({ lat: data?.nearMerchantsFound[0]?.latitude, lng: data?.nearMerchantsFound[0]?.longitude });
          setMerchantsInfo(data);
        } else {
          toast.warn(message);
        }
      } catch (err) {
        console.error(err);
        toast.error('Something went wrong', {
          className: 'themetoast',
        });
      }
    };

    init();
  }, [latLong, debouncedSearchTerm]);

  const getMyLocation = () => {
    const location = window.navigator && window.navigator.geolocation;

    if (location) {
      location.getCurrentPosition(
        (position) => {
          setLatLong({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          setLatLong({ latitude: 'err-latitude', longitude: 'err-longitude' });
        }
      );
    }
  };

  const options = {
    disableDefaultUI: true,
    zoomControl: true,
  };

  return (
    <div className="find_store_container">
      <div className="content_wrapper">
        <div className="stores_listing_container">
          <input
            name="productSearch"
            className="productSearch"
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Stores"
          ></input>
          <div className="stores_div">
            {merchantsInfo?.nearMerchantsFound && merchantsInfo?.nearMerchantsFound.length > 0 && (
              <>
                <p className="listing_title">Nearest Stores</p>
                <div className="stores_listing_wrapper">
                  {merchantsInfo?.nearMerchantsFound.map((merchant, index) => {
                    merchant.onClick = () => history.push(`/vendor/${merchant.alias}`);
                    return <StoreCard card={merchant} key={index} />;
                  })}
                </div>
              </>
            )}
            <p className="listing_title"> Other Stores</p>
            <div className="stores_listing_wrapper">
              {merchantsInfo?.otherMerchantsFound &&
                merchantsInfo?.otherMerchantsFound.length > 0 &&
                merchantsInfo?.otherMerchantsFound.map((merchant, index) => {
                  merchant.onClick = () => history.push(`/vendor/${merchant.alias}`);
                  return <StoreCard card={merchant} key={index} />;
                })}
            </div>
          </div>
        </div>

        <div className="map_wrapper">
          <div style={{ height: '78vh', width: '100%' }}>
            <GoogleMapReact zoom={14} center={center} options={options} onLoad={onMapLoad}>
              {merchantsInfo?.otherMerchantsFound &&
                merchantsInfo?.otherMerchantsFound.length > 0 &&
                merchantsInfo?.otherMerchantsFound.map(({ name, image, latitude, longitude }, index) => {
                  return <Marker lat={latitude} lng={longitude} name={name} img={image} />;
                })}
            </GoogleMapReact>
          </div>
        </div>
      </div>
    </div>
  );
};

const StoreCard = ({ card }) => (
  <div key={card._id} className="store_card m-auto m-sm-0" onClick={card?.onClick}>
    <div className="store_card_imgs">
      <img className="store_card_big_img" src={card.image || ''} />
      <img className="store_card_mini_img" src={card.logoImage || ''} />
    </div>
    <div className="store_card_description">
      <div className="description1">
        <span>{card?.name}</span>
        <span>{card?.distance ? card?.distance + ' mi' : 'N/A'}</span>
      </div>
      <div className="description2">
        <div className="d-flex align-items-center">
          <img width="20" height="10" src="https://www.clipartmax.com/png/middle/307-3078264_star-rating-icon-rating-star-single-png.png" />
          <span>{card?.avgRating}</span>
          <span>{` (${card?.reviewsCount})`}</span>
        </div>
        <div>
          <span>
            {card?.isMerchantClosed && 'Closed'} {card.isAllowPreORder && 'Pre-order'}
          </span>
        </div>
      </div>
    </div>
  </div>
);

export default FindStorePage;
