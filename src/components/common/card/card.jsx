/* eslint-disable */ 
import React from "react";
import { Card } from "react-bootstrap";
import "./card.css";
export default function card({ image, title, text }) {
  return (
    <>
      <Card className="radius mx-auto cardwid">
        <Card.Img className="image-size" variant="top" src={image} />
        <Card.Body className="text-center">
          <Card.Title className="DMSans-Bold">{title}</Card.Title>
          <Card.Text className="DMSans-Light pt-3">{text}</Card.Text>
        </Card.Body>
      </Card>
    </>
  );
}
