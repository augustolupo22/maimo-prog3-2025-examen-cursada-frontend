import React from 'react';
import { Formik, Form, Field } from 'formik';

function validateEmail(value) {
  let error;
  if (!value) {
    error = 'Required';
  } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
    error = 'Invalid email address';
  }
  return error;
}

function validateEmptyText(value) {
  let error;
  if (!value) {
    error = 'Required!';
  }
  return error;
}

const FormAddLead = ({ handleAddLead }) => (
  <div className='flex items-center justify-center px-4 p-20'>
    <div className='w-full max-w-3xl rounded-2xl bg-white p-8 shadow-lg'>
      <h2 className='mb-6 text-center text-2xl font-bold text-gray-800'>
        Create a new lead
      </h2>

      <Formik
        initialValues={{
          name: '',
          email: '',
          message: '',
          owner: '',
        }}
        onSubmit={(values, { resetForm }) => {
          handleAddLead(values);
          resetForm();
        }}
      >
        {({ errors, touched }) => (
          <Form className='space-y-6'>
            <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
              <div>
                <label
                  htmlFor='name'
                  className='block text-sm font-medium text-gray-700'
                >
                  Name
                </label>
                <Field
                  name='name'
                  validate={validateEmptyText}
                  className='mt-1 w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500'
                  placeholder='Full name'
                />
                {errors.name && touched.name && (
                  <div className='mt-1 text-sm text-red-600'>{errors.name}</div>
                )}
              </div>

              <div>
                <label
                  htmlFor='email'
                  className='block text-sm font-medium text-gray-700'
                >
                  Email
                </label>
                <Field
                  name='email'
                  type='email'
                 
                  className='mt-1 w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500'
                  placeholder='you@example.com'
                />
                {errors.email && touched.email && (
                  <div className='mt-1 text-sm text-red-600'>{errors.email}</div>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor='owner'
                className='block text-sm font-medium text-gray-700'
              >
                Owner (nick alumno)
              </label>
              <Field
                name='owner'
               
                className='mt-1 w-full rounded-lg border border-gray-300 bg-white p-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500'
                placeholder='Owner'
              />
              {errors.owner && touched.owner && (
                <div className='mt-1 text-sm text-red-600'>{errors.owner}</div>
              )}
            </div>

            <div>
              <label
                htmlFor='message'
                className='block text-sm font-medium text-gray-700'
              >
                Message
              </label>
              <Field
                name='message'
                as='textarea'
                rows='4'
      
                className='mt-1 w-full resize-none rounded-lg border border-gray-300 bg-white p-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-indigo-500'
                placeholder='Enter message'
              />
              {errors.message && touched.message && (
                <div className='mt-1 text-sm text-red-600'>
                  {errors.message}
                </div>
              )}
            </div>

            <button
              type='submit'
              className='w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
            >
              Submit
            </button>
          </Form>
        )}
      </Formik>
    </div>
  </div>
);

export default FormAddLead;
