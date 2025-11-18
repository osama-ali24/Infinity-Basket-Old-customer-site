import * as Yup from 'yup';

export const BillingAddress = Yup.object().shape({
  billingStreetAddress: Yup.string().required('Street address is required'),
  billingHouseNo: Yup.string().required('House number is required'),
  billingPostCode: Yup.string().required('Post code is required'),
  billingCity: Yup.string().required('City is required'),
  specialInstruction: Yup.string().required('Instruciton is required'),
});
