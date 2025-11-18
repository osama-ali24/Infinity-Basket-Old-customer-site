/* eslint-disable */
import React, { useContext, useEffect, useRef, useState } from 'react';
import { Button, Col, Container, Media, Modal, Row } from 'react-bootstrap';
import Sidebar from '../../components/sidebar';
import Content from '../../components/content';
import './categories.css';
import { getRequest, postRequest } from '../../apiClient';
import { getMerchantsByLatLng, merchantDetail } from '../../globalConstant';
import { AppContext } from '../../global';
import { toast } from 'react-toastify';
import _ from 'lodash';
import { useHistory, useLocation, useParams } from 'react-router-dom';
import moment from 'moment';
import momentTz from 'moment-timezone';
import StarRatings from 'react-star-ratings';

const Categories = () => {
  const history = useHistory();
  const { goBack } = history;
  const location = useLocation();
  let params = useParams();

  const { global, setGlobal, setInitialGlobalValues } = useContext(AppContext);
  const [categories, setCategories] = useState([]);
  const [productsData, setProductsData] = useState({});
  const [categoryId, setCategoryId] = useState('');
  const [modalShow, setModalShow] = useState(false);
  const [showOnce, setShowOnce] = useState(true);
  const [price, setPrice] = useState({});
  const [priceFilter, SetPriceFilter] = useState(0);
  const [catIndex, setCatIndex] = useState('');
  const [catId, setCatId] = useState('');
  const [filter, setFilter] = useState({
    minPrice: 1,
    maxPrice: 10000
  });
  const [limit, setLimit] = useState(48);
  const [offset, setOffset] = useState(0);
  const firstMount = useRef(true);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalPaginationCount, setTotalPaginationCount] = useState(0);
  const [search, setSearch] = useState('');

  useEffect(() => {
    // if (categoryId === undefined) return;
    setLimit(48);
    setOffset(0);
    firstMount.current = false;
    getMerchantProducts();
  }, [categoryId]);

  useEffect(() => {
    firstMount.current === false && getMerchantProducts();
  }, [offset, limit, search]);


  const getMerchantProducts = () => {
    setGlobal({ ...global, loading: true });
    const selectedMerchantName = params?.merchant_name || global?.selectedMerchantName;
    if (selectedMerchantName) {
      let searchValue = '';

      if (search) {
        searchValue = `&productName=${search}`;
      }

      getRequest(
        `${merchantDetail}/${selectedMerchantName}/details/web?categoryId=${categoryId}&weekDay=${moment().format(
          'dddd'
        )}&timeZone=${momentTz.tz.guess()}&limit=${limit}&offset=${offset}${searchValue}`
      ).then((res) => {
        setGlobal({ ...global, loading: false, selectedMerchantName });
        if (res?.status == 200 && res?.data?.success) {
          setTotalProducts(res.data.data.totalProducts);
          setCategories(res.data.data.categories);

          let productsUpdate = [];
          if (productsData && productsData.popularProducts && productsData.popularProducts.length && offset !== 0) {
            productsUpdate.popularProducts = [...productsData.popularProducts, ...res.data.data.popularProducts];
            productsUpdate.merchantDetails = res.data.data.merchantDetails;
            productsUpdate.totalProducts = res.data.data.totalProducts;

            productsUpdate.popularProducts = _.uniqBy(productsUpdate.popularProducts, '_id');

          } else {
            productsUpdate = res.data.data;
          }

          setTotalPaginationCount(productsUpdate.popularProducts.length);

          setProductsData(productsUpdate);

          if (showOnce) {
            if (res.data.data.merchantDetails.isMerchantClose && res.data.data.merchantDetails.isPreOrder) {
              setModalShow(true);
              setShowOnce(false);
            }
          }
        }
        if (res?.status == 401) {
          toast(res?.data?.message || res?.err?.message, {
            className: 'themetoast'
          });

          setInitialGlobalValues();
          window.location.href = '/register-login';
        }
        if (res.status === 200 && res.data.success === 0) {
          toast(res.data.message, {
            className: 'themetoast'
          });
        }
      });
    }
    else {
      const location = window.navigator && window.navigator.geolocation;

      if (location) {
        location.getCurrentPosition(
          async (position) => {
            getMerchantWithOrWithoutLocation(position.coords.latitude, position.coords.longitude);
          },
          (error) => {
            getMerchantWithOrWithoutLocation(0, 0);
            setGlobal({ ...global, loading: false });
          }
        );
      }
    }
  };
  const handlePageClick = (event = '') => {
    let offsetFound = offset + limit;

    if (search != event) {
      setOffset(0);
    } else
      setOffset(offsetFound);
  };

  const handleSearch = (event = '') => {
    if (search != event) {
      setSearch(event);
      setOffset(0);
    } else {
      setSearch(event);
    }
  };

  const getMerchantWithOrWithoutLocation = async (lat, long) => {
    // lat = 33.711944;
    // long = 73.037576;
    let res = await postRequest(
      `${getMerchantsByLatLng}?isPriceFilterApplied=${priceFilter}&minPrice=${filter.minPrice}&maxPrice=${filter.maxPrice
        }&weekDay=${moment().format('dddd')}&timeZone=${momentTz.tz.guess()}`,
      { lat, long }
    );
    setGlobal({ ...global, loading: false });
    if (res?.status == 200 && res?.data?.success) {
      // console.log(res);

      if (res?.data?.data?.isMerchantExist === false) {
        history.replace('/find-store');
        return;
      }
      setGlobal({ ...global, selectedMerchantName: res?.data?.data?.merchantDetails?.alias });
      setCategories(res.data.data.categories);
      setProductsData(res.data.data);
      if (showOnce) {
        if (res.data.data.merchantDetails.isMerchantClose && res.data.data.merchantDetails.isPreOrder) {
          setModalShow(true);
          setShowOnce(false);
        }
      }
    }
    if (res?.status == 401) {
      // history.replace('/');
      toast(res?.data?.message || res?.err?.message, {
        className: 'themetoast'
      });

      setInitialGlobalValues();
      window.location.href = '/register-login';
    }
    if (res?.status === 200 && res?.data?.success === 0) {
      toast(res.data.message, {
        className: 'themetoast'
      });
    }
  };

  const setIndexAndId = (index, id) => {
    setCatIndex(index);
    setCatId(id);
  };
  const getCategoryProducts = (id = '') => {
    setCategoryId(id);
  };
  const priceChange = (val) => {
    SetPriceFilter(1);
    setFilter({
      minPrice: val.min,
      maxPrice: val.max
    });
  };
  const filterApply = () => {
    getMerchantProducts();
  };
  return (
    <div>
      {/* <Slider /> */}
      <Container className="my-md-5">
        <Row>
          <Col md={3} className="mb-5 mb-md-0 mt-3 mt-md-0">
            <Media className="position-relative mb-3">
              <Media.Body className="banner-content">
                <img
                  width={64}
                  height={64}
                  className="mr-3 rounded-circle border"
                  src={productsData?.merchantDetails?.image || '/assets/images/favicon.svg'}
                  alt="Image"
                />
                <div className="t-text">{productsData?.merchantDetails?.name}</div>

                <div className="d-flex align-items-center">
                  <StarRatings
                    rating={productsData?.merchantDetails?.avgRating || 0}
                    starDimension="20px"
                    starSpacing="1px"
                    starRatedColor="#e89828"
                    starEmptyColor="#E2E2E2"
                  />
                  <span className="rating-txt ml-1 mt-1" style={{ color: 'white' }}>
                    {productsData?.merchantDetails?.avgRating} ({productsData?.merchantDetails?.reviewsCount || ''})
                  </span>
                </div>
              </Media.Body>
            </Media>

            <span className="notify_location" style={{ marginTop: 0 }}>
              If location permission is not provided please go to setting to enable location services for browser
            </span>

            <div className="category-box">
              <Sidebar
                categoryId={categoryId}
                categories={categories ? [...categories, { name: 'All', _id: '' }].reverse() : []}
                getIndexAndId={setIndexAndId}
                getCategoryProducts={getCategoryProducts}
                priceChange={priceChange}
                filterApply={filterApply}
              />
            </div>
          </Col>


          <Col md={9}>

            {Object.keys(productsData).length ? (
              <Content handlePageClick={handlePageClick} handleSearch={handleSearch}
                       pageCount={Math.ceil(totalProducts / limit)} setCategoryId={setCategoryId}
                       productsData={productsData} catIndex={catIndex} catId={catId}/>
            ) : (
              <div
                className="text-center">{/* <img src={'/assets/images/no-location.png'} className="img-fluid" width={'50%'} /> */}</div>
            )}
          </Col>
        </Row>
      </Container>

      <Modal
        aria-labelledby="contained-modal-title-vcenter"
        className="order-modal-backdrop"
        show={modalShow}
        onHide={() => setModalShow(false)}
        backdrop={false}
        centered={true}
      >
        <Modal.Header closeButton={false}>
          <Modal.Title id="contained-modal-title-vcenter">Pre-order
            from {productsData && productsData?.merchantDetails?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="show-grid">
          <Container>
            <Row>
              <Col xs={12} md={12}>
                {productsData && productsData?.merchantDetails?.dialogeInfo}
              </Col>
            </Row>
          </Container>
        </Modal.Body>
        <Modal.Footer>
          <Button onClick={() => setModalShow(false)} className="primary-bg">
            Pre-order Now
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              history.goBack();
            }}
          >
            Back
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};
export default Categories;
