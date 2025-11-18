/* eslint-disable */
import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../../global';
import { slideBanner } from '../../globalConstant';
import { getRequest } from '../../apiClient';
import { Carousel, Col, Row } from 'react-bootstrap';
import { useWindowSize } from 'react-use';
import Payment from '../footer/payment';

export default function Slider() {
  const { global, setGlobal } = useContext(AppContext);
  const [sliderData, setSliderData] = useState([]);
  const { width, height } = useWindowSize();

  useEffect(() => {
    getRequest(slideBanner)
      .then((res) => {
        if (res.data.success === 1 && res.status === 200) {
          const {
            data: {
              data: { webBanners },
            },
          } = res;
          setSliderData(webBanners);
        }

        if (res?.status == 401) {
          toast(res?.data?.message || res?.err?.message, {
            className: 'themetoast',
          });

          setInitialGlobalValues();
          window.location.href = '/register-login';
        }
      })
      .catch((err) => {
        console.log(err);
      });
    setGlobal({ ...global, showCart: true });
  }, []);

  return (
    <Carousel className="mt-3">
      {sliderData.map((slide, index) => {
        return (
          <Carousel.Item key={index}>
            {slide.type === 1 ? (
              <>
                <div id="myDivHome">
                  <img className="img-responsive" src={slide.url} alt="First slide" />
                </div>
              </>
            ) : (
              <div id="myDivHome">
                <video autoPlay muted loop playsInline>
                  <source src={slide.url} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            )}
          </Carousel.Item>
        );
      })}
    </Carousel>
  );
}
