/* eslint-disable */
import React from "react";
import { Button } from "react-bootstrap";
export default function SideRadiusButton({ text, onClick }) {
  return (
    <>
      <Button
        style={{
          width: "100%",
          fontFamily: "DMSans-Regular",
          backgroundColor: "#E89828",
          borderRadius: "50px",
          fontSize: "14px",
          height: "40px",
          borderColor: "#E89828",
        }}
        onClick={() => onClick()}
      >
        {text}
      </Button>
    </>
  );
}
