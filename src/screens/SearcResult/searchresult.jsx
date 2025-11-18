/* eslint-disable */
import React, { useState, useEffect, useContext } from 'react';
import './searchresult.css';
import SearchBox from '../../components/searchbox';
import { useWindowSize } from 'react-use';
import { Container, Row, Col, Card, Form, Carousel } from 'react-bootstrap';
import { AiFillStar } from 'react-icons/ai';
import { useHistory } from 'react-router-dom';
import { postRequest } from '../../apiClient';
import { merchantListing } from '../../globalConstant';
import { AppContext } from '../../global';
import { toast } from 'react-toastify';

const Slider = ({ promotionalBanners }) => {
  return (
    <Carousel indicators={false}>
      {promotionalBanners &&
        promotionalBanners?.map((val, index) => (
          <Carousel.Item key={index}>
            <div id="myDiv">
              <img src={val.image} alt="First slide" />
            </div>
          </Carousel.Item>
        ))}
    </Carousel>
  );
};

const SearchResult = () => {
  const { width, height } = useWindowSize();
  const history = useHistory();
  const { global, setGlobal } = useContext(AppContext);
  const [merchant, setMerchant] = useState('');
  const [merchantData, setMerchantData] = useState([]);
  const [cities, setCities] = useState([]);
  const [message, setMessage] = useState('');
  const [promotionalBanners, setPromotionalBanners] = useState([]);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    getMerchant();
    return () => {};
  }, [merchant, global.postalAddress]);
  const getMerchant = () => {
    setGlobal({ ...global, clearPrevious: false, loading: true });
    let params = {
      lat: global.postalAddress.lat,
      long: global.postalAddress.lng,
      merchantName: merchant,
    };
    postRequest(`${merchantListing}`, params).then((res) => {
      setGlobal({ ...global, loading: false });

      if (res.data.success) {
        if (res.data.data.isCityExist) {
          res.data.data.merchantTypesArr.forEach((item) => {
            //  console.log(item)
            item.toShow = 4;
            item.viewAll = false;
          });
          setMerchantData(res.data.data.merchantTypesArr);
          setPromotionalBanners(res.data.data.promotionsFound);
          setCities([]);
          setMessage('');
        } else {
          setCities(res.data.data.citiesFound);
          setMessage(res.data.message);
        }
      } else {
        toast.error(res.data.message, {
          className: 'themetoast',
        });
      }
    });
  };

  const search = (val) => {
    // let pattern = /^[a-zA-Z0-9]+$/;
    let pattern = /[a-zA-Z][a-zA-Z ]+[a-zA-Z]$/;
    if (pattern.test(val)) {
      setMerchant(val);
    }
    if (val == '') {
      setMerchant(val);
    }
  };
  const changeCity = (e) => {
    const locate = JSON.parse(e.target.value);
    setGlobal({
      ...global,
      postalAddress: {
        address: locate.name,
        lat: locate.lat,
        lng: locate.long,
      },
    });
    setMerchant(locate.name);
  };

  return (
    <div>
      <Container className=" my-5">
        <Row>
          <Col md={12}>
            <SearchBox search={search} />
          </Col>
        </Row>
      </Container>
      <Container className="mb-5">{/* {width < 500 ? null : <Slider promotionalBanners={promotionalBanners}/>} */}</Container>
      <Container className="mb-5">
        {merchantData &&
          merchantData.map((val, index) => {
            const data = val.merchants.slice(0, val.toShow);
            return (
              <div key={index}>
                <h3 className="heading bold pl-2">{val.name}</h3>

                <Row className="m-0 mb-3">
                  {val?.merchants &&
                    data.map((item, ind) => {
                      return (
                        <>
                          <Col sm={6} md={3} key={ind} className="p-2" onClick={() => history.push(`/vendor/${item.alias}`)}>
                            <Card className="search-card">
                              {item?.badgeType === 1 ? <div className="position">PreOrder</div> : null}
                              {item?.badgeType === 2 ? <div className="position">Closed</div> : null}
                              {item?.badgeType === 3 ? <div className="position">Open</div> : null}
                              <Card.Img variant="top" src={item?.image} />
                              <Card.Body className="p-2">
                                <div className="d-flex align-items-baseline justify-content-between flex-wrap">
                                  <Card.Title
                                    className="line-clamp mb-2"
                                    style={{ fontSize: '19px', width: '72%', fontFamily: 'DMSans-Medium' }}
                                  >
                                    {item.name}
                                  </Card.Title>
                                  <Card.Title className="text-secondary mb-2">
                                    <small style={{ fontSize: '15px' }}>{item.distance} mi</small>
                                  </Card.Title>
                                </div>
                                <div className="text-secondary bold  ">{item?.tagLine}</div>

                                <div className="d-flex position-absolute justify-content-between " style={{ bottom: '2px' }}>
                                  <div>
                                    <AiFillStar size={25} className="primary-color" />
                                    <span className="rating-txt ml-1">
                                      {item.avgRating} ({item.reviewsCount})
                                    </span>
                                  </div>
                                </div>
                              </Card.Body>
                            </Card>
                          </Col>
                          {val.toShow === ind + 1 && !val.viewAll && val.merchants.length > 4 ? (
                            <Col>
                              <a
                                id="viewall"
                                onClick={() => {
                                  val.viewAll = true;
                                  val.toShow = val.merchants.length;
                                  setRefresh(!refresh);
                                }}
                              >
                                {' '}
                                <span className="lm">Show More </span>{' '}
                              </a>
                            </Col>
                          ) : null}

                          {ind + 1 === val.merchants.length && val.viewAll && val.merchants.length > 4 ? (
                            <Col xs="12">
                              <a
                                id="viewall"
                                onClick={() => {
                                  val.viewAll = false;
                                  val.toShow = 4;
                                  setRefresh(!refresh);
                                }}
                              >
                                {' '}
                                <span className="lm"> Show Less </span>{' '}
                              </a>
                            </Col>
                          ) : null}
                        </>
                      );
                    })}
                </Row>
              </div>
            );
          })}
        {cities.length == 0 && merchantData.length == 0 && global.loading === false ? (
          <h2>No Vendor Found</h2>
        ) : global.loading === true ? (
          <h2>Loading Vendor...</h2>
        ) : null}

        {cities?.length > 0 ? (
          <div>
            <h5 className="text-danger">{message}</h5>
            <div>
              <h5>Here are some cities where we operate</h5>
              <Form.Control as="select" custom onChange={(e) => changeCity(e)}>
                <option>Select City</option>
                {cities.map((val, index) => (
                  <option key={val._id} value={JSON.stringify(val)}>
                    {val.name}
                  </option>
                ))}
              </Form.Control>
            </div>
          </div>
        ) : null}
      </Container>
    </div>
  );
};
export default SearchResult;
