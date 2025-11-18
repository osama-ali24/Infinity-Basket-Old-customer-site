import React, { useRef } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { toast } from 'react-toastify';
import Refer from '../../assets/images/img_refer_a_friend.svg';

const ShareAndEarn = () => {
  const textAreaRef = useRef(null);
  const copyToClipboard = (e) => {
    textAreaRef.current.select();
    document.execCommand('copy');
    // This is just personal preference.
    // I prefer to not show the whole text area selected.
    e.target.focus();
    toast.info('Copied!', {
      className: 'themetoast',
    });
  };
  return (
    <div className="share-screen">
      <Container>
        <Row>
          <Col md="12" className="border mx-3 rounded text-center">
            <div>
              <img className="w-100" src={Refer} />
            </div>
            <div className="refer-title">Tell a friend</div>
            <Row className=" my-5">
              <Col md={{ span: 5, offset: 3 }} className="mb-2">
                <div className="refer-input">
                  <input type="text" ref={textAreaRef} value="http://onelink.to/e85tgu" readOnly={true} />
                </div>
              </Col>
              <Col md="2" xs="12" className="text-left mb-2">
                <button className="copy-link" onClick={copyToClipboard}>
                  Copy Link
                </button>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
};
export default ShareAndEarn;
