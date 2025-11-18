/* eslint-disable */
import React, { memo, useContext, useEffect, useRef, useState } from 'react';
import { Alert, Carousel, Col, Container, Media, Row } from 'react-bootstrap';
import { AppContext } from '../global';
import SingleProduct from '../components/singleproduct';
import InfiniteScroll from 'react-infinite-scroll-component';

const Content = memo(({ productsData, setCategoryId, catIndex, catId, pageCount = 0, handlePageClick, handleSearch}) => {
  const { global, setGlobal } = useContext(AppContext);
  let topRef = useRef();
  const [productsDataS, setProductsDataS] = useState('');
  const [totalProducts, setTotalProducts] = useState(0);
  const [currentProducts, setcurrentProducts] = useState(0);
  const [sv, setSv] = useState('');
  const handleClick = () => {
    setCategoryId('');
  };

  const handlePageUpdateClick = () => {

    handlePageClick(sv);

    return;
  }

  const handleProductSearchChange = (event) => {
    const searchValue = event.target.value;

    if (searchValue.length === 0 || searchValue.length === 3 || searchValue.length === 5 || searchValue.length === 7 || searchValue.length === 9 || searchValue.length === 11 || searchValue.length > 13) {
      handleSearch(searchValue);
      setSv(searchValue);
    }

    return;

    //empty value check
    if (searchValue === '') {
      setProductsDataS(productsData);
      setSv(searchValue);
      return;
    }

    const { popularProducts, promotionalProducts, totalProducts} = productsData;

    // filter popular product
    const filterPopularProducts = popularProducts.filter((item) => {
      return item.name?.toLowerCase().indexOf(searchValue?.toLowerCase()) !== -1;
    });

    // filter promotional product
    const filterPromotionalProducts = promotionalProducts.filter((item) => {
      return item.name?.toLowerCase().indexOf(searchValue?.toLowerCase()) !== -1;
    });

    //make copy of current product data
    const productsDataCopy = { ...productsData };

    // update the copy product data object property
    productsDataCopy.popularProducts = filterPopularProducts;
    productsDataCopy.promotionalProducts = filterPromotionalProducts;
    productsDataCopy.totalProducts = totalProducts;

    // update the state
    setProductsDataS(productsDataCopy);
    setTotalProducts(productsDataCopy.totalProducts);
  };

  useEffect(() => {
    setProductsDataS(productsData);
    setcurrentProducts(productsData?.popularProducts?.length || 0);
    setTotalProducts(productsData?.totalProducts || 0);
  }, [productsData]);

  return (
    <>
      <Media className="position-relative">
        {productsData?.merchantDetails?.bannerImages && productsData?.merchantDetails?.bannerImages.length > 0 && (
          <Carousel className="product-page-banner">
            {productsData?.merchantDetails?.bannerImages.map(({ url, _id }) => (
              <Carousel.Item key={_id}>
                <img src={url}/>
              </Carousel.Item>
            ))}
          </Carousel>
        )}
      </Media>
      <div className="bread-crumb-category mb-3">Home / Vendors / {productsData?.merchantDetails?.name}</div>
      {productsData?.merchantDetails?.isAllergic ? (
        <Alert className="my-3 rounded-0 alert-warning" style={{ padding: '4px' }} variant="warning">
          If you or someone you are ordering food for has any food allergies, please contact the store before ordering
          to enquire about
          allergens in menu items and food preparation.
        </Alert>
      ) : null}

      <div className="product-section">
        <div>
          <Container>
            <Row>
              <Col lg="6" className="pl-0 ml-0">
                <input
                  onClick={handleClick}
                  name="productSearch"
                  className="productSearch"
                  onChange={handleProductSearchChange}
                  placeholder="Search Products"
                ></input>
              </Col>
              <Col lg="6" className="pl-0 ml-0">
                <div className="paginate-text">{currentProducts} of {totalProducts}</div>
              </Col>
            </Row>
          </Container>

          <div>
            {productsDataS?.promotionalProducts?.length > 0 ?
              <h3 className="product-heading">Promotional Products</h3> : null}
            <Row className="mt-4 mb-0">
              {productsDataS?.promotionalProducts?.map((val, index) => (
                <Col key={index} md={3} className="pl-1 pt-0 pb-0 mb-5">
                  <SingleProduct item={val}/>
                </Col>
              ))}
            </Row>
          </div>
          <div className="d-flex justify-content-center"></div>
        </div>
        <InfiniteScroll
          dataLength={productsDataS?.popularProducts?.length || 12}
          next={handlePageUpdateClick}
          hasMore={true}
        >
          <Row className="mt-5 m-0">
            {productsDataS?.popularProducts?.map((val, index) => {
              return (
                <Col key={index} sm={6} md={3} className="pl-1 pr-1 pt-0 pb-0 mb-5">
                  <SingleProduct item={val} index={index} catIndex={catIndex} catId={catId}/>
                </Col>
              );
            })}
          </Row>
        </InfiniteScroll>
      </div>
    </>
  );
});

export default Content;
