/* eslint-disable */
import React, { useState, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import '../../screens/custom-pickup/custom-pickup.css';
import { Container, Row, Col, Button } from 'react-bootstrap';
export default function ImageUpload({ onUpload, name, pro, tempPic }) {
  const [file, setFile] = useState('');
  const [preview, setPrievew] = useState('');

  useEffect(() => {}, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: 'image/*',
    onDrop: (acceptedFile) => {
      setFile(acceptedFile[0]);
      setPrievew(URL.createObjectURL(acceptedFile[0]));
      onUpload(acceptedFile[0]);
    },
  });
  return (
    <>
      <Container>
        {/* This div will be our drop area */}
        <Row className="text-center mt-3 fua fileUploadArea">
          <Col sm="5">
            <div className=" py-4" {...getRootProps()}>
              <div>
                {tempPic && tempPic ? (
                  <img width="120px" height="120px" src={tempPic} alt="upload" className="upImg" />
                ) : preview && preview ? (
                  <img width="120px" height="120px" src={preview} alt="upload" className="upImg" />
                ) : (
                  <img width="52px" height="34px" src={'/assets/images/btn_upload.svg'} alt="upload" className=" upImg" />
                )}

                <input {...getInputProps()} name={name} {...pro} />
                {isDragActive ? <p className="imgUpText">Drop the files here ...</p> : <p className="imgUpText">Drag & Drop image here</p>}
              </div>
            </div>
          </Col>
          <Col sm="1">
            <div className="imgUpText">OR</div>
          </Col>
          <Col sm="6" className="pb-3 pt-4 pt-md-0 pb-sm-0">
            <div {...getRootProps()}>
              <Button className="upload">Upload Image</Button>
            </div>
          </Col>
        </Row>
      </Container>
    </>
  );
}
