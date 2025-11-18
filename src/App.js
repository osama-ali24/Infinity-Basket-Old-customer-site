/* eslint-disable */
import './App.css';
import { BrowserRouter as Router, Switch, Route, useHistory, useLocation, Redirect } from 'react-router-dom';
import Home from '../src/screens/home/home';
import Header from './screens/header';
import Footer from './screens/footer';
import CustomPickup from './screens/custom-pickup/custom-pickup';
import SearchResult from './screens/SearcResult/searchresult';
import Categories from './screens/Categories/categories';
import RegisterLogin from './screens/Register-login/register-login';
import Product from './screens/Product/product';
import PlaceOrder from './screens/place-order/place-order';
import Orders from './screens/order-table/orders';
import OrderDetail from './screens/order-table/orderDetail';
import CartInfo from './components/common/cart-info';
import { useContext, useEffect, useState } from 'react';
import { AppContext } from './global';
import Mycart from './screens/my-cart';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Loader from './components/loader';
import Payment from './screens/Payment/payment';
import ForgotPassword from './screens/forgot-password';
import ResetPassword from './screens/Reset-password';
import NewAddress from './screens/addressbook/address';
import EditAddress from './screens/addressbook/edit-address';
import MyProfile from './screens/addressbook/my-profile';
import ManageProfile from './screens/addressbook/profile-nav';
import AddressBook from './screens/addressbook/showAddress';
import PickupServiceForm from './components/custom-pickup';
import ProtectedRoutes from './components/common/protectedRoutes';
import PastOrderDetail from './screens/order-table/past-order-details';
import { Container, Modal, Row, Button, Col } from 'react-bootstrap';
import { unRatedOrder, userRating, rateDismiss } from './globalConstant';
import { getRequest, postRequest } from './apiClient';
import Bike from './assets/images/Popup_bakcground.svg';
import StarRatings from 'react-star-ratings';
import ShareAndEarn from './screens/ShareAndEarn/share-and-earn';
import CookieConsent, { Cookies } from 'react-cookie-consent';
import SiteMap from './components/siteMap';
import CookiePolicy from './screens/policy/cookie_policy';
import TermAndCondition from './screens/policy/term_and_conditions';
import Privacy from './screens/policy/privacy';
import FindStorePage from './screens/findStore';
import TermsAndConditionPage from './screens/terms-and-condition-page';

const App = () => {
  const [refresh, setRefresh] = useState(false);
  const history = useHistory();
  const clocation = useLocation();
  const { global, setGlobal, socket, setInitialGlobalValues } = useContext(AppContext);
  const [modalShow, setModalShow] = useState(false);
  const [rating, setRating] = useState(5);
  const [tip, setTip] = useState(0);
  const [isTipOffered, setIsTipOffered] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [order, setOrder] = useState({});

  useEffect(() => {
    setRefresh(!refresh);
  }, [global.showCart]);

  useEffect(() => {
    if (global.isAuthenticated) {
      getOrder();
    }
  }, [global.isAuthenticated]);
  const getOrder = () => {
    getRequest(unRatedOrder)
      .then((res) => {
        if (res.status === 200 && res.data.success) {
          if (res.data.data.type != 0) {
            setModalShow(true);
            setOrder(res.data.data);
          }
        } else if (res?.status == 401) {
          // history.replace('/');
          toast(res?.data?.message || res?.err?.message, {
            className: 'themetoast',
          });

          setInitialGlobalValues();
          window.location.href = '/register-login';
        } else {
          toast.error(res.data.message, {
            className: 'themetoast',
          });
        }
      })
      .catch((err) => console.log(err));
  };
  const noThanks = () => {
    getRequest(`${rateDismiss}/${order.orderId}/rate/dismiss`)
      .then((res) => {
        if (res.status === 200 && res.data.success) {
          setFeedback('');
          setTip(0);
          setRating(5);
          setIsTipOffered(false);
          setModalShow(false);
          toast.error(res.data.message, {
            className: 'themetoast',
          });
        }

        if (res.status === 200 && res.data.success == 0) {
          toast.error(res.data.message);
        }
      })
      .catch((err) => console.log(err));
  };
  const submit = () => {
    let params = {
      rating: rating,
      spRating: rating,
      merchantRating: rating,
      orderId: order.orderId,
      feedback: feedback,
    };

    postRequest(userRating, params)
      .then((res) => {
        if (res.status === 200 && res.data.success) {
          setFeedback('');
          setTip(0);
          setRating(5);
          setIsTipOffered(false);
          setModalShow(false);
          toast.error(res.data.message, {
            className: 'themetoast',
          });
        }

        if (res.status === 200 && res.data.success == 0) {
          toast.error(res.data.message);
        }
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    if (socket) {
      socket.on('spOrderDelivered', (res) => {
        setOrder(res.socket.resource);
        setModalShow(true);
      });
    }
    return () => {
      if (socket) {
        socket.removeListener('spOrderDelivered');
      }
    };
  }, [socket]);

  const [currentPath, setCurrentPath] = useState('');
  const pathToCheck = ['/cookiepolicy', '/privacy', '/terms-and-condition'];

  useEffect(() => {
    setCurrentPath(clocation.pathname);
  }, [clocation.pathname]);
  const render = () => {
    if (pathToCheck.includes(currentPath)) {
      return null;
    } else {
      return <Header />;
    }
  };
  return (
    <>
      <Modal
        animation={false}
        aria-labelledby="contained-modal-title-vcenter"
        className="order-modal-backdrop"
        show={modalShow}
        centered={true}
        onHide={() => setModalShow(false)}
        backdrop="static"
        size="lg"
      >
        <div className="">
          <Modal.Body className="show-grid">
            <Container>
              <Row>
                <Col xs={12} md={4}>
                  <img style={{ width: '600px' }} src={Bike} />
                </Col>
                <Col xs={12} md={8}>
                  <h2 className="mb-3">Rate your experience?</h2>
                  <h6 className="mb-3">Rate your rider "{order?.spName}"</h6>

                  <div className="mb-3">
                    <StarRatings
                      rating={rating}
                      // rating={detail?.avgRating}
                      starHoverColor="#E89828"
                      changeRating={(e) => setRating(e)}
                      starRatedColor="#E89828"
                      starDimension="25px"
                      numberOfStars={5}
                      name="rating"
                      className="mb-4"
                    />
                  </div>

                  <h6>Feedback (Optional)</h6>

                  <textarea
                    placeholder="Any feedback for us?"
                    className="w-100 p-2 textarea"
                    rows="4"
                    style={{ resize: 'none' }}
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                  />
                  <div className=" text-right my-3">
                    <button className="no-thanks" onClick={() => noThanks()}>
                      {' '}
                      No, Thanks
                    </button>
                    <button className="submit-rating" onClick={() => submit()}>
                      Submit
                    </button>
                  </div>
                </Col>
              </Row>
            </Container>
          </Modal.Body>
        </div>
      </Modal>
      {global.loading ? <Loader /> : null}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      {/* <Header /> */}
      {render()}
      {history.location.pathname !== '/forgot-password' ? <CartInfo /> : null}
      <div style={{ minHeight: '65vh' }}>
        <Switch>
          <Route exact path="/">
            <Redirect to="/vendor" />
          </Route>
          <ProtectedRoutes exact path="/custom-pickup">
            <CustomPickup />
          </ProtectedRoutes>
          <Route path="/cookiepolicy" component={CookiePolicy}></Route>
          <Route path="/terms_and_conditon" component={TermAndCondition}></Route>
          <Route path="/privacy" component={Privacy}></Route>
          <Route path="/terms-and-condition" component={TermsAndConditionPage}></Route>
          <Route path="/register-login">
            <RegisterLogin />
          </Route>
          <Route exact path="/vendors" component={SearchResult} />
          <Route exact path="/vendor" component={Categories} />
          <Route exact path="/vendor/:merchant_name" component={Categories} />
          <Route exact path="/vendor/:merchant_name/product/:product_name" component={Product} />
          <Route exact path="/vendor/product/:product_name" component={Product} />
          <ProtectedRoutes exact path="/place-order" component={PlaceOrder} />
          <ProtectedRoutes exact path="/payment" component={Payment} />
          <ProtectedRoutes exact path="/orders" component={Orders} />
          <ProtectedRoutes exact path="/orders/:id" component={OrderDetail} />
          <ProtectedRoutes exact path="/orders/past-order/:id" component={PastOrderDetail} />
          <ProtectedRoutes exact path="/new-address" component={NewAddress}></ProtectedRoutes>
          <ProtectedRoutes exact path="/address-book" component={AddressBook}></ProtectedRoutes>
          <ProtectedRoutes exact path="/share-and-earn" component={ShareAndEarn}></ProtectedRoutes>
          <ProtectedRoutes exact path="/my-profile" component={MyProfile}></ProtectedRoutes>
          <ProtectedRoutes exact path="/edit-address" component={EditAddress}></ProtectedRoutes>
          <Route exact path="/my-cart" component={Mycart} />
          <ProtectedRoutes exact path="/pickup-service" component={PickupServiceForm} />
          <Route exact path="/forgot-password" component={ForgotPassword} />
          <Route exact path="/reset-password" component={ResetPassword} />
          <ProtectedRoutes path="/manage-profile" component={ManageProfile} />
          <Route exact path="/site-map" component={SiteMap} />
          <Route exact path="/find-store" component={FindStorePage} />
        </Switch>
      </div>
      <Footer />
      {/* <CookieConsent
        location="bottom"
        buttonText="OK"
        cookieName="infinity"
        style={{ background: '#0c6d7f' }}
        buttonStyle={{ background: '#E89828', color: 'white', fontSize: '13px' }}
        expires={150}
      >
        This website uses cookies to enhance the user experience.{' '}
        <span
          onClick={() => window.open('https://infinity.com/cookiepolicy.html')}
          style={{ fontSize: '15px', cursor: 'pointer' }}
          className="primary-color"
        >
          Read Cookies Policy
        </span>
      </CookieConsent> */}
    </>
  );
};
export default App;
