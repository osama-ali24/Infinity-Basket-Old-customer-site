/* eslint-disable */ 
import React, { useEffect, useContext } from "react";
import "./home.css";
import { AppContext } from "../../global";
import Homee from "../../components/home/index";
export default function Home() {
  const { global, setGlobal } = useContext(AppContext);
  useEffect(() => {
    setGlobal({ ...global, showCart: true });
  }, []);
  return (
    <div>
      <Homee />
    </div>
  );
}
