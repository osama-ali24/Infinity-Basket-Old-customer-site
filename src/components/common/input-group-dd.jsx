/* eslint-disable */
import React, { useState, useContext } from 'react';
import { Form, InputGroup, FormControl, Button, Dropdown, DropdownButton, Col } from 'react-bootstrap';
import styles from './input-group.module.css';
import { AppContext } from '../../global';

export default function InputGroupDd({ icon, ph, handleSubmit }) {
  const [value, setValue] = useState('');

  const { global, setGlobal } = useContext(AppContext);

  const handleChange = (evt) => {
    evt.persist();
    const { value } = evt.target;
    setValue(value);
  };
  const handleSubmitValue = (evt) => {
    evt.preventDefault();
    console.log('value is', value);
    if (handleSubmit) handleSubmit(value);
  };
  return (
    <>
      <Form className="w-100  d-inline-block">
        <Form.Row>
          <Col xs="12">
            <InputGroup className="w-100">
              <InputGroup.Prepend>
                <InputGroup.Text
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '30px 0 0 30px',
                    borderRight: 'none',
                  }}
                >
                  <span className="dt medium">
                    <strong>Delivered to:</strong>{' '}
                  </span>
                </InputGroup.Text>
              </InputGroup.Prepend>
              <FormControl
                className={styles.ddleftRoundBorder}
                placeholder={ph}
                aria-label={ph}
                onChange={handleChange}
                type="value"
                aria-describedby="basic-addon2"
                readOnly={true}
                value={global.postalAddress.address || ''}
              />
              {/* <InputGroup.Append>
                <InputGroup.Text id="basic-addon1" className={styles.dd}>
                  <DropdownButton
                    className="border-left-0"
                    as={InputGroup.Append}
                    variant="outline-secondary"
                    title={
                      <img
                        style={{ transform: "rotate(90deg)" }}
                        src="/assets/images/icon_arrow_payment_options.png"
                      ></img>
                    }
                    id="input-group-dropdown-2"
                  >
                    <Dropdown.Item href="#">Action</Dropdown.Item>
                    <Dropdown.Item href="#">Another action</Dropdown.Item>
                    <Dropdown.Item href="#">Something else here</Dropdown.Item>
                    <Dropdown.Divider />
                    <Dropdown.Item href="#">Separated link</Dropdown.Item>
                  </DropdownButton>
                  {/* {
                    <Button
                      style={{ backgroundColor: "#e89828" }}
                      onClick={handleSubmitValue}
                      className="border-0"
                    >
                     <img src={icon} className="img-fluid" alt="input group append"/>
                    </Button>
                  } 
                </InputGroup.Text>
              </InputGroup.Append> */}
            </InputGroup>
          </Col>
        </Form.Row>
      </Form>
    </>
  );
}
