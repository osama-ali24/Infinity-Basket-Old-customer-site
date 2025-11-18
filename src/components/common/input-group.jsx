import React, { useState } from "react";
/* eslint-disable */
import { Form, InputGroup, FormControl, Button } from "react-bootstrap";
import styles from "./input-group.module.css";

export default function InputGroupIcon({ icon, ph, handleSubmit }) {
  const [value, setValue] = useState("");
  const handleChange = (evt) => {
    evt.persist();
    const { value } = evt.target;
    setValue(value);
  };
  const handleSubmitValue = (evt) => {
    evt.preventDefault();
    if (handleSubmit) handleSubmit(value);
  };
  return (
    <>
      <Form className="">
        <InputGroup>
          <FormControl
            className={styles.leftRoundBorder}
            placeholder={ph}
            aria-label={ph}
            onChange={handleChange}
            type="value"
            aria-describedby="basic-addon2"
          />
          <InputGroup.Append>
            <InputGroup.Text id="basic-addon1" className={styles.bgorange}>
              {
                <Button
                  style={{ backgroundColor: "#e89828" }}
                  onClick={handleSubmitValue}
                  className="border-0"
                >
                  <img
                    src={icon}
                    className="img-fluid"
                    alt="input group append"
                  />
                </Button>
              }
            </InputGroup.Text>
          </InputGroup.Append>
        </InputGroup>
      </Form>
    </>
  );
}
