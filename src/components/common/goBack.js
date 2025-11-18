import React from 'react';
import { useHistory } from 'react-router-dom';
export default function GoBack() {
  const history = useHistory();
  const { goBack } = history;
  return (
    <>
      <button
        style={{
          backgroundColor: '#E89828',
          borderRadius: '25px',
          color: 'white',
          padding: '7px 10px',
          fontFamily: 'DMSans-Regular',
          fontSize: '14px',
        }}
        onClick={() => goBack()}
      >
        &larr;&nbsp;Back
      </button>
    </>
  );
}
