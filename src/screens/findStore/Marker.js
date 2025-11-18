import React from 'react';
import './marker.css';

const Marker = (props) => {
    const { name, img, id } = props;
    return (
      <div className="marker"
        style={{ backgroundImage: `url(${img} )`, cursor: 'pointer' }}
        title={ name }
      />
    );
  };

  export default Marker;