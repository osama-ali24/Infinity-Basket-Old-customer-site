import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import "./index.css";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css";
import { Router, useLocation } from "react-router-dom";
import { createBrowserHistory } from "history";
import { AppContext, AppProvider } from "./global";
import { sw } from './sw';

const history = createBrowserHistory();

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};
ReactDOM.render(
  <React.StrictMode>
    <Router history={history}>
      <AppProvider>
        <ScrollToTop />
        <App />
      </AppProvider>
    </Router>
  </React.StrictMode>,
  document.getElementById("root")
);
