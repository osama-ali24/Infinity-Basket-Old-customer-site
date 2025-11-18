import React, { useContext } from "react";
import { Redirect, Route } from "react-router-dom";
import { AppContext } from "../../global";

export default function ProtectedRoutes({
  path,
  component: Component,
  render,
  ...rest
}) {
  const { global, setGlobal } = useContext(AppContext);
 

  return (
    <>
      <Route
        {...rest}
        render={(props) => {
        
          if (global.isAuthenticated === false) {
            return <Redirect push to="/register-login" />;
          } else {
            return Component ? <Component {...props} /> : render(props);
          }
        }}
      />
    </>
  );
}
