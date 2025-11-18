/* eslint-disable */
import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col, Table } from 'react-bootstrap';
import { getRequest, postRequest } from '../../apiClient';
import { makeDefault } from '../../globalConstant';
import { toast } from 'react-toastify';
import { AppContext } from '../../global';
import { useHistory } from 'react-router-dom';

export default function ShowAddress({ onEdit, onchng }) {
  const { global, setGlobal, setInitialGlobalValues } = useContext(AppContext);
  const [addresses, setAddresses] = useState([]);
  const history = useHistory();

  const handleEdit = (address) => {
    onEdit(address);
  };

  useEffect(() => {
    getAddress();
  }, []);
  const getAddress = () => {
    setGlobal({ ...global, loading: true });
    getRequest('user/fetch/address')
      .then((res) => {
        setGlobal({ ...global, loading: false });
        if (res?.data?.success) {
          setAddresses(res.data.data.addresses);
        }

        if (res?.status == 401) {
          // history.replace('/');
          toast(res?.data?.message || res?.err?.message, {
            className: 'themetoast',
          });

          setInitialGlobalValues();
          window.location.href = '/register-login';
        }
        if (res?.status == 200 && res?.data?.success == 0) {
          toast(res?.data?.message || res?.err?.message, {
            className: 'themetoast',
          });
        }
      })
      .catch((err) => {
        setGlobal({ ...global, loading: false });
        toast('Error occured');
        console.log(err);
      });
  };
  const handleMakeDefault = (id) => {
    setGlobal({ ...global, loading: true });
    const params = {
      addressId: id,
    };
    postRequest(makeDefault, params)
      .then((res) => {
        setGlobal({ ...global, loading: false });

        if (res.data.success) {
          toast(res.data.message, {
            className: 'themetoast',
          });

          getAddress();
          if (history.location.state?.goto === 'ab') history.goBack();
        }
      })
      .catch((err) => {
        setGlobal({ ...global, loading: false });
        console.log(err);
        toast('error occured', {
          className: 'themetoast',
        });
      });
  };
  return (
    <Container fluid className="mt-5 mb-3  ">
      <Row className="show-address">
        <Col sm="12" className="text-left">
          <Row>
            <Col xs="12" className="align-items-center d-flex align-self-center">
              <p className="title">Address Books</p>
            </Col>
            {/* <Col xs="11" className=" mb-5"></Col> */}
          </Row>
          {/* {addresses.length > 0 ? (
            <Row className="mb-4 mt-2 ">
              <Col xs="2">
                <span className="lableAdd">Name</span>
              </Col>
              <Col xs="6">
                <span className="lableAdd zeroPadding zeroMargin">Street Address</span>
              </Col>
              <Col xs="2">
                <span className="lableAdd zeroPadding zeroMargin">City</span>
              </Col>
            </Row>
          ) : null} */}
          <Table responsive borderless className="add">
            {addresses.length > 0 ? (
              <thead className="lableAdd">
                <tr>
                  <th>Name</th>
                  <th>street Address</th>
                  <th>City</th>
                </tr>
              </thead>
            ) : null}

            {addresses.map((address, index) => {
              return (
                <tbody key={index}>
                  <tr>
                    <td>{global.user.firstName}</td>
                    <td className="line-clamp" width="350px">
                      {address.description}
                    </td>
                    <td>{address.city}</td>
                    <td>
                      <button className="edit" onClick={() => handleEdit(address)}>
                        Edit
                      </button>
                    </td>
                    <td>
                      {address.isSelected ? (
                        <button disabled className="makeDefault border-0" style={{ background: '#0c6d7f' }}>
                          <span className=" text-justify"> Default</span>
                        </button>
                      ) : (
                        <button className="makeDefault " onClick={() => handleMakeDefault(address._id)}>
                          <span className=" text-justify">Make Default</span>
                        </button>
                      )}
                    </td>
                  </tr>
                </tbody>

                // <Row className="mt-3 mb-5 ">
                //   <Col xs="2" className=" align-self-center ">
                //     <span className="data"></span>
                //   </Col>
                //   <Col xs="6" className="align-items-center align-self-center align-content-center">
                //     <span className="data">{address.description}</span>
                //   </Col>
                //   <Col xs="2" className="align-items-center align-self-center align-content-center">
                //     <span className="data">{address.city}</span>
                //   </Col>

                //   <Col xs="1" className="align-items-center align-self-center align-content-center text-right ">
                //     <button className="edit" onClick={() => handleEdit(address)}>
                //       Edit
                //     </button>
                //   </Col>

                //   <Col xs="1">
                //     {address.isSelected ? (
                //       <span className="text-justify py-1 px-4 makeDefault border-0" style={{ background: '#0c6d7f' }}>
                //         Default
                //       </span>
                //     ) : (
                //       <button className="makeDefault " onClick={() => handleMakeDefault(address._id)}>
                //         <span className=" text-justify"> Make Default</span>
                //       </button>
                //     )}
                //   </Col>
                // </Row>
              );
            })}
          </Table>

          <Row>
            <Col>
              <button className="addnewadd mt-5 " onClick={() => onchng()}>
                Add new address
              </button>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
}
