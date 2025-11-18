/* eslint-disable */ 
import React from "react";
import { Field, ErrorMessage } from "formik";

export default function FormikInput({ type, name, ph, value, onClick }) {
  console.log("value in field .......", value);
  return (
    <>
      <Field
        type={type}
        name={name}
        placeholder={ph}
        className="customInuput"
        value={value}
        onClick={onClick}
      />
      <ErrorMessage className="text-danger pl-3" component="div" name={name} />
    </>
  );
}
