import axios from 'axios';

// import store from '../src/index'; // for error handling for api response
// import { ToastContainer, toast, Slide } from 'react-toastify';

const baseUrl = 'https://api.myinfinitybasket.com/api/v1/en'; // Live

// const baseUrl = 'http://54.71.30.131:3000/api/v1';  //Staging
// const baseUrl = 'http://192.168.1.40:3000/api/v1';   //local connection

// GEt Method for get request
axios.defaults.withCredentials = true;
const getRequest = async (url) => {
  const response = await axios.get(`${baseUrl}/${url}`, { withCredentials: true }).catch(function (error) {
    if (error.response) {
      return {
        err: error.response.data,
        status: error.response.status,
      };
    }

    if (error?.status == 401) {
      // toast(res?.data?.message || res?.err?.message, {
      //   className: 'themetoast',
      // });

      // setInitialGlobalValues();
      window.location.href = '/register-login';
    }
  });

  return response;
};

// POST Method for post request
const postRequest = async (url, params) => {
  const response = await axios.post(`${baseUrl}/${url}`, params, { withCredentials: true }).catch(function (error) {
    if (error.response) {
      return {
        err: error.response.data,
        status: error.response.status,
      };
    }

    if (error?.status == 401) {
      // toast(res?.data?.message || res?.err?.message, {
      //   className: 'themetoast',
      // });

      // setInitialGlobalValues();
      window.location.href = '/register-login';
    }
  });

  return response;
};
// PUT Method for put request
const putRequest = async (url, params) => {
  const response = await axios.put(`${baseUrl}/${url}`, params, { withCredentials: true }).catch(function (error) {
    if (error.response) {
      return {
        err: error.response.data,
        status: error.response.status,
      };
    }

    if (error?.status == 401) {
      // toast(res?.data?.message || res?.err?.message, {
      //   className: 'themetoast',
      // });

      // setInitialGlobalValues();
      window.location.href = '/register-login';
    }
  });

  return response;
};
// Delete Method for delete request
const deleteRequest = async (url, param) => {
  const response = await axios.delete(`${baseUrl}/${url}`, {
    withCredentials: true,
    data: { cardId: param.cardId },
  });

  return response;
};
// POST Method for post request
const PICTURE = async (url, imageFile) => {
  let bodyFormData = new FormData();
  bodyFormData.append('image', imageFile);

  const response = await axios({
    method: 'post',
    url: `${baseUrl}/${url}`,
    withCredentials: true,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  return response;
};

const VIDEO = async (url, imageFile) => {
  let bodyFormData = new FormData();
  bodyFormData.append('video', imageFile.image);

  const response = await axios({
    method: 'post',
    url: `${baseUrl}/${url}`,
    withCredentials: true,
    data: bodyFormData,
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  return response;
};

// const logOut = () => {
//     // toast.success('Logout Successfully')
//     store.dispatch({ type: 'logout' });
// }

export { baseUrl, getRequest, postRequest, putRequest, deleteRequest, PICTURE };
