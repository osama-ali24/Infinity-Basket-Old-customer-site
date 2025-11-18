/* eslint-disable */ 
import React from 'react';
import {Media} from 'react-bootstrap';
import { AiFillStar } from "react-icons/ai";


const Review = () => {
    return ( 
                <div className="mt-5">
                  <h3 className="bold">Review (1)</h3>
                  <button className="review-btn">Add Review</button>

                  <ul className="list-unstyled my-5">
                  {['Oleh Chabanov','Fahad Naeem'].map((val,index)=>(

                    <Media as="li" className="mb-3" key={index}>
                <img
                  width={120}
                  height={120}
                  className="rounded-circle mr-5"
                  src="/assets/images/img_costco.png"
                  alt="Generic placeholder"
                  />
                <Media.Body>
                <div className="d-flex justify-content-between">
              <div>
               
                <span className="review-title ml-1">{val && val}</span>
              </div>
              <div className="position">
                <span className="mr-2">19 Dec, 2020</span>
                  
              <AiFillStar size={20} className="primary-color" />
              <AiFillStar size={20} className="primary-color" />
              <AiFillStar size={20} className="primary-color" />
              <AiFillStar size={20} className="primary-color" />
              <AiFillStar size={20} color="#E2E2E2" />
                  
                  </div>
            </div>
                  <p>
                    Cras sit amet nibh libero, in gravida nulla. Nulla vel metus
                    scelerisque ante sollicitudin commodo. Cras purus odio,
                    vestibulum in vulputate at, tempus viverra turpis. Fusce
                    condimentum nunc ac nisi vulputate fringilla. Donec lacinia
                    congue felis in faucibus.
                  </p>
                </Media.Body>
              </Media>
                  ))}
              </ul>

              </div>
     );
}
 
export default Review;


            //         <Media as="li">
            //     <img
            //       width={120}
            //       height={120}
            //       className="rounded-circle mr-5"
            //       src="/assets/images/img_costco.png"
            //       alt="Generic placeholder"
            //       />
            //     <Media.Body>
            //     <div className="d-flex justify-content-between">
            //   <div>
               
            //     <span className="review-title ml-1">{val}</span>
            //   </div>
            //   <div className="position">
            //     <span className="mr-2">19 Dec, 2020</span>
                  
            //   <AiFillStar size={20} className="primary-color" />
            //   <AiFillStar size={20} className="primary-color" />
            //   <AiFillStar size={20} className="primary-color" />
            //   <AiFillStar size={20} className="primary-color" />
            //   <AiFillStar size={20} color="#E2E2E2" />
                  
            //       </div>
            // </div>
            //       <p>
            //         Cras sit amet nibh libero, in gravida nulla. Nulla vel metus
            //         scelerisque ante sollicitudin commodo. Cras purus odio,
            //         vestibulum in vulputate at, tempus viverra turpis. Fusce
            //         condimentum nunc ac nisi vulputate fringilla. Donec lacinia
            //         congue felis in faucibus.
            //       </p>
            //     </Media.Body>
            //   </Media>
               