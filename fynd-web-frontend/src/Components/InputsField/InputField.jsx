import React from "react";
import "./input.css";

export default function InputField({value,...props }) {
  return <input className="search-input" {...props}  {...(value !== undefined ? { value: value ?? "" } : {})}/>;
}
