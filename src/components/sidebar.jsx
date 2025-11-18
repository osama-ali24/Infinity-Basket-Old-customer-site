/* eslint-disable */
import React, { useState, useEffect, useContext } from 'react';
import { AppContext } from '../global';
import { useWindowSize } from 'react-use';
import { Accordion, Card, Button, Form, Row, Col, Container } from 'react-bootstrap';
import { FaAngleRight } from 'react-icons/fa';
import { AiOutlineAlignLeft } from 'react-icons/ai';
import InputRange from 'react-input-range';
import 'react-input-range/lib/css/index.css';

const Sidebar = ({ categories, getCategoryProducts, priceChange, filterApply, categoryId, getIndexAndId }) => {
  const { width, height } = useWindowSize();
  const { global, setGlobal } = useContext(AppContext);
  const [rotateIcon, setRotateIcon] = useState(0);
  const [toggle, setToggle] = useState(false);
  const [value, setValue] = useState(0);
  const [isPriceRange, setPriceRange] = useState({ min: 1, max: 500 });

  useEffect(() => {
    priceChange(isPriceRange);

    if (categoryId === '') {
      setRotateIcon(0);
    }
  }, [isPriceRange, categoryId]);

  useEffect(() => {
    console.log(global);
    // setRotateIcon(global.catIndex);
    // console.log('accordian');
    // console.log(global.catIndex, global.catId);
    getCategoryProducts(global.catId);
  }, [global.catIndex, global.catId]);

  return (
    <>
      <Accordion defaultActiveKey="0">
        <Card className="border-0">
          <Accordion.Toggle as={Card.Header} eventKey="0" className="card-header text-white primary-bg px-2 ">
            <AiOutlineAlignLeft size={25} className="mr-2" /> All Categories
          </Accordion.Toggle>
          <Accordion.Collapse eventKey="0">
            <Card.Body className="p-0">
              <Accordion>
                {categories &&
                  categories.map((val, index) => (
                    <Card key={index} className={rotateIcon == index ? 'category-bg-active border-0' : 'border-0'}>
                      <Card.Header className="px-2">
                        <div
                          style={{
                            fontSize: '15px',
                            fontFamily: 'DMSans-Regular',
                            cursor: 'pointer',
                          }}
                          className={rotateIcon == index ? 'primary-color' : 'text-secondary'}
                          onClick={() => {
                            setRotateIcon(index);
                            getIndexAndId(index, val._id);
                            getCategoryProducts(val._id);
                          }}
                        >
                          {val.name}
                        </div>
                      </Card.Header>
                    </Card>
                  ))}
              </Accordion>
            </Card.Body>
          </Accordion.Collapse>
        </Card>
      </Accordion>
    </>
  );
};

export default Sidebar;
