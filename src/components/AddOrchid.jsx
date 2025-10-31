import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addNewOrchid } from '../store/orchidThunks';
import OrchidForm from './OrchidForm';
import { Container } from 'react-bootstrap';

function AddOrchid() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (values) => {
    dispatch(addNewOrchid(values));
    alert('Orchid added successfully!');
    navigate('/'); // Quay về trang chủ
  };

  // Giá trị ban đầu cho một form tạo mới
  const initialValues = {
    name: '',
    image: '',
    rating: 0,
    isSpecial: false,
    isNatural: false,
    color: '',
    numberOfLike: 0,
    origin: '',
    category: ''
  };

  return (
    <Container className="py-4">
      <h2>Add a New Orchid</h2>
      <p>Fill out the form below to add a new orchid to the collection.</p>
      <hr/>
      <OrchidForm
        onSubmit={handleSubmit}
        initialValues={initialValues}
      />
    </Container>
  );
}

export default AddOrchid;