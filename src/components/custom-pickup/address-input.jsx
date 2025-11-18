/* eslint-disable */ 
import React, { useContext, useState } from "react";
import CustomField from "../common/formik-input";
import { Row, Col, Modal, Button } from "react-bootstrap";
import { AppContext } from "../../global";

export default function AddressInput({
  streetAddressName,
  houseNoName,
  postCodeName,
  cityName,
  addressLabel,
  bar,
  streetAddress,
  town,
  postalCode,
}) {
  const { global, setGlobal } = useContext(AppContext);
  return (
    <>
      {bar ? (
        <span className="adress-label pl-2">{addressLabel}</span>
      ) : (
        <span className="adress-label pl-2">{addressLabel}</span>
      )}

      {bar ? (
        <Col
          xs="12"
          className="text-right my-4 "
          style={{
            height: "2px",
            width: "100%",
            backgroundColor: "lightGray",
          }}
        ></Col>
      ) : null}
      {bar ? <label className="pl-2">Address*</label> : null}

      <CustomField
        value={streetAddress}
        name={streetAddressName}
        type="text"
        ph="Street Address"
        onClick={() => setGlobal({ ...global, showMap: true })}
      ></CustomField>
      <CustomField
        name={houseNoName}
        type="text"
        ph="Apartment, Building, House No, Etc"
      ></CustomField>

      <Row className="mt-5 mb-5">
        <Col sm="6">
          <span className="pl-2 adress-label ">Post Code / ZIP Code*</span>
          <CustomField
            name={postCodeName}
            type="text"
            ph="Post Code / ZIP Code*"
            value={postalCode}
          />
        </Col>
        <Col sm="6">
          <span className="pl-2 adress-label ">Town/ City*</span>
          <CustomField
            name={cityName}
            type="text"
            ph="Town/ City*"
            value={town}
          />
        </Col>
      </Row>
    </>
  );
}
