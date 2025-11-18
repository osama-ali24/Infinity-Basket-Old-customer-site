/* eslint-disable */
import React, { useState, useEffect, useContext } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { toast } from 'react-toastify';
import { AppContext } from '../../global';
import debounce from 'lodash.debounce';
import { BiMinus } from 'react-icons/bi';
import { BiPlus } from 'react-icons/bi';
import './counter.css';

export default function Counter({ quantity, val, subto, availableStock, del, productName }) {
  const [count, setCount] = useState(val);
  const [show, setShow] = useState(false);
  // console.log(availableStock, count);
  const { global, setGlobal } = useContext(AppContext);
  useEffect(() => {
    // if(global.isNoDel === true){
    //   setCount(1)
    //   return
    // }
    // alert("conter 1")
    if (count > availableStock) {
      toast.error('Out of Stock');
      return;
    }

    quantity(count);
  }, [count]);

  useEffect(() => {
    // alert("counter")
    // alert(val)
    setCount(val);
  }, [subto]);
  return (
    <div className="counter-wrapper">
      <button
        className="bg-white counter_btn"
        onClick={() => {
          if (count === 1) {
            const debouncedSave = debounce(
              () => setGlobal({ ...global, isNoDel: true, currentDelCount: del, currentDelName: productName }),
              500
            );
            debouncedSave();
            // setGlobal({...global, isNoDel: true, currentDelCount: del, currentDelName: productName})
          } else {
            setCount(count - 1);
          }
        }}
      >
        <BiMinus />
      </button>
      {count}
      <button
        className="counter_btn counter_btn_second"
        onClick={() => {
          if (count > availableStock - 1) {
            toast('Out of Stock', {
              className: 'themetoast',
            });
            return;
          }
          setCount(count + 1);
        }}
      >
        <BiPlus />
      </button>
    </div>
  );
}
