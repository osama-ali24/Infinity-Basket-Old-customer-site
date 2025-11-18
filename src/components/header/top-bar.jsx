/* eslint-disable */
import React, { useContext } from 'react';
import { Navbar, Nav, NavDropdown } from 'react-bootstrap';
import { Link, useHistory } from 'react-router-dom';
import { AppContext } from '../../global';
import Logout from './logout';
import './header.css';
import { getRequest } from '../../apiClient';
import { logout } from '../../globalConstant';

import { toast } from 'react-toastify';
import { GiHamburgerMenu } from 'react-icons/gi';

export default function TopBar() {
  const history = useHistory();
  const { global, setGlobal, socketDisconnect, setInitialGlobalValues } = useContext(AppContext);
  const handleClcik = (e) => {
    e.persist();

    const name = e.target.name;
    if (name === 'logout') {
      getRequest(logout)
        .then((res) => {
          if (res?.data?.success && res.data.message) {
            setInitialGlobalValues();
            toast(res.data.message, {
              className: 'themetoast',
            });
            localStorage.removeItem('infinity');
            history.replace('/');
          }
          if (res?.status == 401) {
            // history.replace('/');
            toast(res?.data?.message || res?.err?.message, {
              className: 'themetoast',
            });

            setInitialGlobalValues();
            window.location.href = '/register-login';
          }
          if (res.status === 200 && res.data.success === 0) {
            toast(res?.err?.message, {
              className: 'themetoast',
            });
            localStorage.removeItem('infinity');
            history.replace('/');
          }
        })
        .catch((err) => {
          console.log(err);
          toast('error', {
            className: 'themetoast',
          });
          localStorage.removeItem('infinity');
          history.replace('/');
        });
    }
    if (name === 'manage_account') {
      history.push('/manage-profile');
    }
    if (name === 'orders') {
      history.push('/orders');
    }
    if (name === 'share_earn') {
      history.push('/share-and-earn');
    }
  };

  return (
    <>
      <Navbar className="pt-0 pb-0  pl-md-5 pr-3 robotoRegular mainDev" expand="lg">
        <Navbar.Toggle aria-controls="basic-navbar-nav" className="mr-auto px-0">
          <GiHamburgerMenu color="#e89828" />
        </Navbar.Toggle>

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="mr-auto">
            <a className="headertext nav-link " href="tel:(051) 8469501">
              <img src="/assets/images/phone-call.svg" alt="phone call" className="pr-1"></img>(051) 8469501
            </a>

            {/* <Nav.Link href="tel:(+92) 204 511 0926" className="headertext text-white" disabled>
              <img src="/assets/images/phone-call.svg" alt="phone call" className="pr-1"></img> (+92) 204 511 0926
            </Nav.Link> */}
            {/* <Nav.Link className="headertext" disabled>
              <img src="/assets/images/email.svg" alt="phone call" className="pr-1"></img> contact@myinifinitybasket.com
            </Nav.Link> */}
            <a href="mailto:contact@myinifinitybasket.com" className="headertext nav-link " disabled>
              <img src="/assets/images/email.svg" alt="phone call" className="pr-1"></img> contact@myinifinitybasket.com
            </a>
          </Nav>

          {global?.user?.id ? (
            <>
              {/* <Nav.Link className="text-white headertext" as={Link} to="/payment">
                <img src="/assets/images/pay.svg" alt="phone call" className="pr-1"></img> Payment
              </Nav.Link> */}

              <Nav.Link className="headertext" as={Link} to="/orders">
                <img src="/assets/images/icon_my_order.svg" alt="phone call" className="pr-1"></img> My orders
              </Nav.Link>
              {/* <Nav.Link className="headertext" as={Link} to="/orders">
              <MdNotificationsNone size={20}/>
                Notifications
              </Nav.Link> */}

              <NavDropdown
                className="text-capitalize"
                title={
                  <>
                    <span className="us">
                      <img src="/assets/images/user.svg" alt="phone call" className="mr-1 ml-md-1"></img>
                    </span>
                    <span className="ustext">{global.user.firstName + ' ' + global.user.lastName}</span>
                  </>
                }
                id="nav-dropdown"
              >
                <NavDropdown.Item eventKey="4.2" name="manage_account" onClick={handleClcik}>
                  Manage Account
                </NavDropdown.Item>
                <NavDropdown.Item style={{ textTransform: 'none' }} eventKey="4.2" name="share_earn" onClick={handleClcik}>
                  Tell a Friend
                </NavDropdown.Item>
                <NavDropdown.Item eventKey="4.3" name="orders" onClick={handleClcik}>
                  My orders
                </NavDropdown.Item>
                <NavDropdown.Item eventKey="4.4" name="logout" onClick={handleClcik}>
                  Logout
                </NavDropdown.Item>
              </NavDropdown>
            </>
          ) : (
            <Nav.Link className="headertext nav-link pl-0" as={Link} to="/register-login">
              <img src="/assets/images/user.svg" alt="phone call" className="pr-1 pb-1"></img>
              Register or sign in
            </Nav.Link>
          )}
        </Navbar.Collapse>
      </Navbar>
    </>
  );
}
