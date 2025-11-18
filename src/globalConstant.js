const userSignUp = 'signUp';
const verification = 'confirm/verification/code';
const logIn = 'login';
const postalAddress = 'user/fetch/address-postcode/web';
const merchantListing = 'user/fetch/merchant/listing';
const merchantProducts = 'user/fetch/merchants';
const productDetail = 'user/fetch/product';
const googleDirection = 'fetch/google-direction-api-data';
const packageSize = 'user/orders/fetch/package/sizes';
const customPlaceOrder = 'user/orders/custom/pickup/order';
const imageUpload = 'upload/image';
const sendPasswordResetCode = 'send/verification/code';
const confirmPassResestCode = 'confirm/reset/password/code';
const resetPassword = 'reset/password';
const postOrder = 'user/orders/post-order';
const calculations = 'user/orders/calculations';
const makeDefault = 'user/set/default-address';
const updateProfile = 'update/profile';
const logout = 'logout';
const editAddress = 'user/address/edit';
const updateDob = 'user/update/dob';
const checkPreOrder = 'user/orders/pre-order-check';
const savedAddress = 'user/fetch/address';
const uploadImage = 'upload/image';
const updateDobImages = 'user/update/dob/docs';
const getOrders = 'user/orders/list/fetch';
const ordersDetail = 'user/orders';
const userRating = 'user/orders/rate/v2';
const unRatedOrder = 'user/orders/unRated';
const rateDismiss = 'user/orders';
const applyPromo = 'user/promoCode/apply';
const resendCode = 'send/verification/code';
const clientSecret = 'stripe/user/setup/customer';
const addCard = 'stripe/user/card/add/v2';
const getCards = 'stripe/user/fetch';
const defaultCard = 'stripe/user/card/default/v2';
const deleteCard = 'stripe/user/card/delete/v2';
const slideBanner = 'user/banners';
const cancelOrder = 'user/orders/cancel-order';
const getMerchants = 'user/fetch/nearest-merchant-web';
const getMerchantsByLatLng = 'user/fetch/nearest-merchant-web';
const merchantDetail = 'user/fetch/merchant';
const bannerImages = 'user/fetch/banner';

export {
  userSignUp,
  verification,
  logIn,
  postalAddress,
  merchantListing,
  merchantProducts,
  productDetail,
  googleDirection,
  packageSize,
  customPlaceOrder,
  imageUpload,
  sendPasswordResetCode,
  confirmPassResestCode,
  resetPassword,
  postOrder,
  calculations,
  makeDefault,
  updateProfile,
  getCards,
  logout,
  clientSecret,
  checkPreOrder,
  addCard,
  savedAddress,
  deleteCard,
  editAddress,
  updateDob,
  uploadImage,
  updateDobImages,
  getOrders,
  ordersDetail,
  userRating,
  unRatedOrder,
  rateDismiss,
  applyPromo,
  resendCode,
  defaultCard,
  slideBanner,
  cancelOrder,
  getMerchants,
  getMerchantsByLatLng,
  merchantDetail,
  bannerImages,
};
