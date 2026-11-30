import React from 'react'
import { useState } from "react";

function getinitialvalue(key, initialValue) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : initialValue;
}






function uselocalstorage(key, initialValue) {
  const [value, setValue] = useState(() => getinitialvalue(key, initialValue));

  function updateValue(newValue) {
    setValue(newValue);
    localStorage.setItem(key, JSON.stringify(newValue));
  }


  return [value, updateValue];

}

export default uselocalstorage
