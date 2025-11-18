/* eslint-disable */
import { Formik, Form, Field, ErrorMessage } from "formik";
import React from "react";
import "./place-order.css";
// import SideBar from "../../components/custom-pickup/Sidebar";
import { Container, Row, Col } from "react-bootstrap";
// import Address from "../custom-pickup/addressInput";
import { BillingAddress } from "../../schema/billing-address-schema";
import YourOrder from "../../components/place-order/your-order";
import Address from "../../components/custom-pickup/address-input";
import Sidebar from "../../components/sidebar";
import { useHistory } from "react-router-dom";

const PlaceOrder = () => {
  const history = useHistory();

  return (
    <>
      <Container className="my-5">
        {/* <Row className="mb-4">
          <Col xs="12" sm="6" md="4">
            <Sidebar />
          </Col>
          <Col xs="12">
            <p className="path-cat">Home/Categories/Groceries</p>
          </Col>
        </Row> */}
        <Row>
          <Col className="pr-sm-5" sm="12">
            <Formik
              initialValues={{
                billingStreetAddress: "",
                billingHouseNo: "",
                billingPostCode: "",
                billingCity: "",
                specialInstruction: "",
              }}
              validationSchema={BillingAddress}
              onSubmit={(values, { setSubmitting }) => {

                setTimeout(() => {
                  setSubmitting(false);
                }, 400);
              }}
            >
              {(props) => {
                return (
                  <Form>
                    <Row>
                      <Col xs="12" lg="5">
                        <Address
                          streetAddressName="billingStreetAddress"
                          houseNoName="billingHouseNo"
                          postCodeName="billingPostCode"
                          cityName="billingCity"
                          addressLabel="Billing Address"
                          bar={true}
                        />

                        <label className="pl-2">Special Instructions</label>
                        <Field
                          name="specialInstruction"
                          style={{
                            backgroundColor: "#F9F9F9",
                            borderRadius: "15px",
                            width: "100%",
                            padding: "5px",
                            borderColor: "#E1E1E1",
                            margin: "5px",
                          }}
                          placeholder="Describe your instructions here…"
                          component="textarea"
                          rows="3"
                        />
                        <ErrorMessage
                          component="div"
                          className="text-danger"
                          name="specialInstruction"
                        />
                      </Col>
                      <Col xs="1" sm="1" className="mt-5 mt-lg-2">
                        <div style={{ height: "100%" }}>
                          <div className="text-center ml-sm-5 vl "></div>
                        </div>
                      </Col>
                      <Col className="pl-sm-5 mt-sm-5" xs="11" lg="6">
                        <YourOrder btnTxt="Place Order" submitForm={props} />
                      </Col>
                    </Row>
                  </Form>
                );
              }}
            </Formik>
          </Col>
        </Row>
      </Container>
    </>
  );
};
export default PlaceOrder;
