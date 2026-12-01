import React from "react";
import InputField from "./InputField";

export default function SearchInput({ setNameFilter, ...props }) {
  const filterNameOnType = ({ target }) => {
    const { value } = target;

    setNameFilter(value.toLowerCase());
  };
  return <InputField onChange={filterNameOnType} {...props} />;
}
