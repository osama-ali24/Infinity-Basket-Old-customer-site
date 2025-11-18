/* eslint-disable */ 
import React from "react";
import { Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { faWifi } from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
export default function socialIcon() {
  return (
    <>
      <Row className="justify-content-between mainCon" noGutters>
        <Col xs="3" className="pr-3">
          <Link to="/facebook">
            <FontAwesomeIcon color="#919191" icon={faFacebookF} />
          </Link>
        </Col>
        <Col xs="3" className="pr-3">
          <Link to="/twitter">
            <FontAwesomeIcon color="#919191" icon={faTwitter} />
          </Link>
        </Col>
        <Col xs="3" className="pr-3">
          <Link to="/youtube">
            <FontAwesomeIcon color="#919191" icon={faYoutube} />
          </Link>
        </Col>
        <Col xs="3">
          <Link to="/wifi">
            <FontAwesomeIcon
              transform={{ rotate: 40 }}
              color="#919191"
              icon={faWifi}
            />
          </Link>
        </Col>
      </Row>
    </>
  );
}
