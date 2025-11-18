import socketIOClient from "socket.io-client";
import React, { useEffect, useState } from "react";

// const baseUrl = "http://54.186.118.166:5500/";
const baseUrl = "http://api.infinity.com"; // Staging



function SocketHandler() {



  const establishConnection = () => {
    // let socket;
    // // console.log('**************************************************');
    // const socketConnection = socketIOClient(
    //   "http://stagingapi.infinity.com"
    // ,{
    //   transports:['websocket']
    // });

    // socketConnection.on("connect", () => {

    //   //  setSocket(socketConnection);
    // });


  };

  useEffect(() => {
    // establishConnection();
  },[]);

  return null;
}
export default SocketHandler;




