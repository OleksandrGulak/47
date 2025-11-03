import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import '../index.css';

const validationSchema = Yup.object({
  name: Yup.string().required('Ім’я обов’язкове'),
  email: Yup.string().email('Невірний формат email').required('Email обов’язковий'),
  password: Yup.string().min(6, 'Мінімум 6 символів').required('Пароль обов’язковий'),
});

export default function MyForm() {
  const handleSubmit = (values) => {
    console.log('Дані форми:', values);
  };

  return (
    <div className="form-container">
      <h2>Реєстрація</h2>
      <Formik
        initialValues={{ name: '', email: '', password: '' }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        <Form className="form-box">
          <label htmlFor="name">Ім’я</label>
          <Field name="name" type="text" />
          <ErrorMessage name="name" component="div" className="error" />

          <label htmlFor="email">Email</label>
          <Field name="email" type="email" />
          <ErrorMessage name="email" component="div" className="error" />

          <label htmlFor="password">Пароль</label>
          <Field name="password" type="password" />
          <ErrorMessage name="password" component="div" className="error" />

          <button type="submit">Надіслати</button>
        </Form>
      </Formik>
    </div>
  );
}
