import * as yup from 'yup';

export const BookFormValidation = yup.object().shape({
  title: yup.string().required('Title is required.'),
  author: yup.string().required('Author is required.'),
  category: yup.string().required('Genre is required.'),
  isbn: yup.string(),
  description: yup
    .string()
    .required('Short description is required.')
    .min(10, 'Short description must be at least 10 characters'),
  synopsis: yup
    .string()
    .required('Complete synopsis is required.')
    .min(20, 'Synopsis must be at least 20 characters'),
  year: yup
    .date()
    .required('Year is required.'),
  pages: yup
    .number()
    .typeError('Pages must be a number')
    .required('Pages is required.')
    .min(1, 'Pages must be at least 1'),
  language: yup.string().required('Language is required.'),
  cover: yup
    .string()
    .transform((v) => (v === '' ? undefined : v))
    .url('Enter a valid cover URL')
    .notRequired(),
  shopName: yup.string(),
  lat: yup.string().required('Latitude is required.'),
  lng: yup.string().required('Longitude is required.'),
});

export const AddBookValidation = BookFormValidation.shape({
  confirmReal: yup
    .boolean()
    .oneOf([true], 'Please confirm this book is real.'),
});
