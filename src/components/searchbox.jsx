/* eslint-disable */
import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const SearchBox = ({ search }) => {
  const [name, setName] = useState('');
  const [valid, setValid] = useState(false);
  const handleChange = (e) => {
    setName(e.target.value);
    if (e.target.value === '') {
      search('');
    }
  };

  return (
    <Container>
      <Row className="justify-content-center">
        <Col xs="12" lg="9" className="outer-box">
          <Row className="justify-content-center">
            <Col xs="8" md="8" lg={9}>
              <input
                size="lg"
                className="search-input"
                pattern="[a-zA-Z][a-zA-Z ]+[a-zA-Z]$"
                type="text"
                value={name}
                onChange={(e) => handleChange(e)}
                placeholder="Search stores"
              />
            </Col>
            <Col xs="4" md="4" lg={3} className="text-center">
              <button
                className="search-btn primary-bg"
                onClick={() => {
                  const pattern = /[a-zA-Z][a-zA-Z ]+[a-zA-Z]$/;
                  if (pattern.test(name)) {
                    console.log(pattern.test(name));
                    search(name);
                  } else {
                    return;
                  }
                  {
                  }
                }}
              >
                Search
              </button>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};
export default SearchBox;
