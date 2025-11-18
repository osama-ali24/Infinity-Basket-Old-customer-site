/* eslint-disable */
import React, { useState, useRef, useEffect, useContext } from 'react';
import { Badge } from 'react-bootstrap';
import { useHistory, useLocation } from 'react-router-dom';
import { useWindowSize } from 'react-use';
import { AppContext } from '../global';

const SingleProduct = ({ item, item: { isStockAvailable }, index, catIndex, catId }) => {
  const sref = useRef();
  const { width } = useWindowSize();

  const [dim, setDim] = useState({ width: '185px', height: '185px', objectFit: 'contain' });
  const history = useHistory();
  const location = useLocation();
  const sizecheck = (image) => {
    if (
      (image.naturalHeight < 350 && image.naturalHeight === image.naturalWidth) ||
      (image.naturalHeight < 350 && image.naturalWidth < 215)
    )
      return 'contain';
    else if (width <= 414) {
      if (
        (image.naturalHeight <= 500 && image.naturalHeight === image.naturalWidth) ||
        (image.naturalHeight <= 500 && image.naturalWidth - image.naturalHeight <= 20)
      ) {
        return 'scale-down';
      } else {
        return 'cover';
      }
    } else {
      return 'cover';
    }
  };
  const handleOnLoad = ({ target }) => {
    //  console.log(target.naturalHeight, target.naturalWidth)
    setDim({
      width: '100%',
      height: '175px',
      objectFit: sizecheck(target),
    });
  };

  // useEffect(() => {
  //   if (index === 0) {

  //     setGlobal({ ...global, SingleProductRef: sref.current.getBoundingClientRect().top });
  //   }
  // }, [index]);

  return (
    <div
      className="product-box"
      onClick={() => {
        // console.log(item)
        history.push(`${history.location.pathname}/product/${(item.alias || item._id).toLowerCase()}`, {
          productId: item._id,
          catIndex: catIndex,
          catId: catId,
        });
      }}
    >
      {!isStockAvailable && (
        <Badge pill bg="success" className={`availbility_badge unavailable_`}>
          {'Out of Stock'}
        </Badge>
      )}
      <div className="product-img img-fluid">
        <div>
          <img
            src={item.image}
            onLoad={handleOnLoad}
            style={{
              ...dim,
            }}
          ></img>
        </div>
        <div ref={sref} className="des-box">
          <div className="product-name">{item?.name}</div>
          <div className="product-price">
            {item.promotionalPrice || item.discountedPrice > 0 ? (
              <del>Rs. {item.price} </del>
            ) : (
              <span style={{ color: '#e89828' }}>Rs.{item.price}</span>
            )}
            <span> {item.promotionalPrice > 0 ? `Rs.${item.promotionalPrice}` : null} </span>
            <span> {!item.promotionalPrice && item.discountedPrice > 0 ? `Rs.${item.discountedPrice}` : null} </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
