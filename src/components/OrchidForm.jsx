// src/components/OrchidForm.jsx

import React from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Button, Form as BootstrapForm, Col, Row, Alert } from 'react-bootstrap';

// Schema validation - Dựa trên data mẫu của bạn
const OrchidSchema = Yup.object().shape({
  name: Yup.string().min(3, 'Too Short!').required('Name is required'),
  image: Yup.string().url('Must be a valid URL').required('Image URL is required'),
  color: Yup.string().required('Color is required'),
  origin: Yup.string().required('Origin is required'),
  category: Yup.string().required('Category is required'),
  isNatural: Yup.boolean(),
  rating: Yup.number().min(0).max(5),
  numberOfLike: Yup.number().min(0),
});

export default function OrchidForm({ onSubmit, initialValues }) {
  // Check xem đây là form Edit (có id) hay Create (không có id)
  const isUpdate = !!initialValues.id;

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={OrchidSchema}
      onSubmit={(values, { setSubmitting, resetForm }) => {
        onSubmit(values); // Gọi hàm dispatch (update hoặc create)
        setSubmitting(false);
        if (!isUpdate) {
          resetForm(); // Reset form nếu là tạo mới
        }
      }}
      enableReinitialize // Rất quan trọng: cho phép form nhận data mới
    >
      {({ isSubmitting, errors, touched, values }) => (
        <Form>
          <Row>
            <Col md={6}>
              <BootstrapForm.Group className="mb-3">
                <BootstrapForm.Label>Name</BootstrapForm.Label>
                <Field 
                  name="name" 
                  as={BootstrapForm.Control}
                  isInvalid={touched.name && !!errors.name}
                />
                <ErrorMessage name="name" component="div" className="invalid-feedback" />
              </BootstrapForm.Group>
            </Col>
            <Col md={6}>
              <BootstrapForm.Group className="mb-3">
                <BootstrapForm.Label>Category</BootstrapForm.Label>
                <Field 
                  name="category" 
                  as={BootstrapForm.Control}
                  isInvalid={touched.category && !!errors.category}
                />
                <ErrorMessage name="category" component="div" className="invalid-feedback" />
              </BootstrapForm.Group>
            </Col>
          </Row>

          <BootstrapForm.Group className="mb-3">
            <BootstrapForm.Label>Image URL</BootstrapForm.Label>
            <Field 
              name="image" 
              as={BootstrapForm.Control}
              isInvalid={touched.image && !!errors.image}
            />
            <ErrorMessage name="image" component="div" className="invalid-feedback" />
          </BootstrapForm.Group>

          <Row>
            <Col md={6}>
              <BootstrapForm.Group className="mb-3">
                <BootstrapForm.Label>Origin</BootstrapForm.Label>
                <Field 
                  name="origin" 
                  as={BootstrapForm.Control}
                  isInvalid={touched.origin && !!errors.origin}
                />
                <ErrorMessage name="origin" component="div" className="invalid-feedback" />
              </BootstrapForm.Group>
            </Col>
            <Col md={6}>
              <BootstrapForm.Group className="mb-3">
                <BootstrapForm.Label>Color</BootstrapForm.Label>
                <Field 
                  name="color" 
                  as={BootstrapForm.Control}
                  isInvalid={touched.color && !!errors.color}
                />
                <ErrorMessage name="color" component="div" className="invalid-feedback" />
              </BootstrapForm.Group>
            </Col>
          </Row>

          <Row>
            <Col md={6}>
              <BootstrapForm.Group className="mb-3">
                <BootstrapForm.Label>Rating (0-5)</BootstrapForm.Label>
                <Field type="number" name="rating" as={BootstrapForm.Control} />
              </BootstrapForm.Group>
            </Col>
            <Col md={6}>
              <BootstrapForm.Group className="mb-3">
                <BootstrapForm.Label>Likes</BootstrapForm.Label>
                <Field type="number" name="numberOfLike" as={BootstrapForm.Control} />
              </BootstrapForm.Group>
            </Col>
          </Row>

          <Field type="checkbox" name="isNatural" as={BootstrapForm.Check} label="Natural Orchid" className="mb-3"/>
          <br/>
          <Field type="checkbox" name="isSpecial" as={BootstrapForm.Check} label="Special Orchid" className="mb-3"/>
          
          <br/>
          <Button type="submit" disabled={isSubmitting}>
            {isUpdate ? 'Save Changes' : 'Add New Orchid'}
          </Button>
        </Form>
      )}
    </Formik>
  );
}