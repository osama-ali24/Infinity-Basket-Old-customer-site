/* eslint-disable */
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCompass } from "@fortawesome/free-solid-svg-icons";
import Button from "../common/button/button";
import {
  Row,
  Col,
  Form,
  InputGroup,
  FormControl,
  Container,
} from "react-bootstrap";
export default function HomeSearch() {
  const [postCode, setpostCode] = useState("");
  const handleChange = (evt) => {
    evt.persist();
    const { value } = evt.target;
    setpostCode(value);
  };
  const handleSubmit = (evt) => {
    evt.preventDefault();
 
  };
  return (
    <>
      <Container fluid className="my-3">
        <Form className=" w-75 d-inline-block">
          <Form.Row>
            <Col xs="2">
              <InputGroup className="mb-sm-3 pt-3">
                <FormControl
                  className="leftRoundBorder"
                  placeholder="Enter your postcode"
                  onChange="handleChange"
                  type="text"
                  aria-describedby="basic-addon2"
                />
                <InputGroup.Append>
                  <InputGroup.Text id="basic-addon2" className="inputPostCode">
                    {
                      <FontAwesomeIcon
                        className="border-left-0 inputPostCode"
                        color="#E89828"
                        icon={faCompass}
                      />
                    }
                  </InputGroup.Text>
                </InputGroup.Append>
              </InputGroup>
            </Col>
          </Form.Row>
        </Form>
        {/* <Row className="justify-content-center">
          <Col
            xs="10"
            sm="11"
            md="9"
            lg="10"
            xl="6"
            className=" pt-0 pl-3 pr-3"
            style={{
              borderRadius: "50px",
              borderStyle: "solid",
              borderColor: "gray",
              borderWidth: "2px",
            }}
          >
            <Row>
              <Col xs="12" sm="9" md="9" lg="10" xl="9">
                <Form className="bg-danger w-75 d-inline-block">
                  <Form.Row>
                    <Col xs="2">
                      <InputGroup className="mb-sm-3 pt-3">
                        <FormControl
                          className="leftRoundBorder"
                          placeholder="Enter your postcode"
                          onChange="handleChange"
                          type="text"
                          aria-describedby="basic-addon2"
                        />
                        <InputGroup.Append>
                          <InputGroup.Text
                            id="basic-addon2"
                            className="inputPostCode"
                          >
                            {
                              <FontAwesomeIcon
                                className="border-left-0 inputPostCode"
                                color="#E89828"
                                icon={faCompass}
                              />
                            }
                          </InputGroup.Text>
                        </InputGroup.Append>
                      </InputGroup>
                    </Col>
                  </Form.Row>
                </Form>
              </Col>
              <Col
                xs="12"
                sm="3"
                md="3"
                lg="2"
                xl="3"
                className="mt-3 text-center pb-2 pb-sm-0 text-sm-right text-lg-center pr-2"
              >
                <Button
                  text="Search"
                  color="#E89828"
                  onClick={handleSubmit}
                ></Button>
              </Col>
            </Row>
          </Col>
        </Row> */}
      </Container>
    </>
  );
}
