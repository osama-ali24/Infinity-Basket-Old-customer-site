/* eslint-disable */
import * as Yup from 'yup';

export const customPickup = Yup.object().shape({
  // pickupStreetAddress: Yup.string().required("Street address required"),
  // pickupPostCode: Yup.string().required("Post code required"),
  // deliveryStreetAddress: Yup.string().required("Street address required"),
  // deliveryPostCode: Yup.string().required("Post code required"),

  // deliveryCity: Yup.string().required("City required"),
  // pickupCity: Yup.string().required("City required"),
  specialInstruction: Yup.string(),
  size: Yup.string().required('Items size is required'),
  fragile: Yup.boolean().required('Required'),
  pickupLat: Yup.string().required('Pickup lat required'),
  pickupLng: Yup.string().required('Pickup lng required'),
  deliveryLat: Yup.string().required('Delivery lat required'),
  deliveryLng: Yup.string().required('Delivery lng required'),
  pickupAddress: Yup.string().required('Pickup address required'),
  deliveryAddress: Yup.string().required('Delivery address required'),
  packageSizeId: Yup.string().required('Package size id required'),
  distance: Yup.number().required('distance required'),
});
