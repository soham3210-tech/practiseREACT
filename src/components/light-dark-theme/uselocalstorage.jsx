import React from 'react'
import { useState } from "react";


function uselocalstorage(key, initialvalue) {
  const [value, setValue] = useState(() => {
    return JSON.parse(localStorage.getItem(key)) || initialvalue;
  });
  function updateValue(newValue) {// when setTheme is called then this run to save the newvalue like light or darkk 
    setValue(newValue);
    localStorage.setItem(key, JSON.stringify(newValue));
  }


  return [value, updateValue];

}

export default uselocalstorage





