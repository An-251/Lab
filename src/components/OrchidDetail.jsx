// src/components/OrchidDetail.jsx

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { fetchOrchids, deleteOrchid, updateOrchid } from '../store/orchidThunks';
import { Card, Button, Badge, Row, Col, Container, Spinner, Modal, Alert } from 'react-bootstrap';
import OrchidForm from './OrchidForm'; // <-- Import form để EDIT

function OrchidDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [showEditModal, setShowEditModal] = useState(false); // State để mở/đóng modal edit

  // 1. Lấy state từ Redux
  const { items: orchids, status } = useSelector(state => state.orchids);
  // Tìm orchid trong state. Lưu ý: id từ mockapi thường là string
  const orchid = orchids.find(o => o.id === id); 

  // 2. Fetch data nếu cần
  useEffect(() => {
    // Nếu state rỗng (ví dụ: F5 trang detail), fetch lại
    if (status === 'idle') {
      dispatch(fetchOrchids());
    }
  }, [status, dispatch]);

  // 3. Xử lý DELETE
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this orchid?')) {
      dispatch(deleteOrchid(id));
      navigate('/'); // Quay về trang chủ sau khi xóa
    }
  };

  // 4. Xử lý UPDATE (từ form)
  const handleUpdate = (values) => {
    // Gửi cả 'id' và 'values' (data) lên thunk
    dispatch(updateOrchid({ ...values, id: orchid.id }));
    setShowEditModal(false); // Đóng modal
  };

  // (Copy hàm renderStars của bạn)
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<span key={i} style={{ color: '#ffc107' }}>★</span>);
      } else {
        stars.push(<span key={i} style={{ color: '#ccc' }}>☆</span>);
      }
    }
    return stars;
  };

  // 5. Xử lý các trạng thái
  if (status === 'loading' || (status === 'idle' && !orchid)) {
    return <div className="text-center"><Spinner animation="border" /></div>;
  }

  if (!orchid) {
    return (
      <Container className="text-center mt-5">
        <h2>Orchid not found</h2>
        <Button variant="primary" onClick={() => navigate('/')}>
          ← Back to Home
        </Button>
      </Container>
    );
  }

  // 6. Render
  return (
    <Container className="py-4">
      <Button 
        variant="outline-primary" 
        onClick={() => navigate('/')}
        className="mb-4"
      >
        ← Back to Collection
      </Button>

      {/* NÚT EDIT VÀ DELETE */}
      <div className="mb-3 d-flex gap-2">
        <Button variant="warning" onClick={() => setShowEditModal(true)}>
          Edit Orchid
        </Button>
        <Button variant="danger" onClick={handleDelete}>
          Delete Orchid
        </Button>
      </div>

      <Row className="justify-content-center">
        <Col lg={10}>
          {/* (Copy toàn bộ Card render của bạn vào đây) */}
          <Card>
            <Row>
              <Col md={6}>
                <Card.Img
                  src={orchid.image}
                  alt={orchid.name}
                  style={{ height: '400px', objectFit: 'cover' }}
                />
              </Col>
              <Col md={6}>
                <Card.Body>
                  <Card.Title className="h2">{orchid.name}</Card.Title>
                  {/* ... (Tất cả Badge, Rating, Info của bạn) ... */}
                  <div className="mb-3">
                    <strong>Rating:</strong>
                    <div>{renderStars(orchid.rating)} ({orchid.rating}/5)</div>
                  </div>
                  <p><strong>Category:</strong> {orchid.category}</p>
                  <p><strong>Origin:</strong> {orchid.origin}</p>
                  <p><strong>Likes:</strong> {orchid.numberOfLike}</p>
                  {/* Thay .Id bằng .id */}
                  <Badge bg="secondary">ID: {orchid.id}</Badge> 
                </Card.Body>
              </Col>
            </Row>
          </Card>
          
          {/* (Video section của bạn) */}
          {orchid.video && (
            <Card className="mt-4">
              {/* ... */}
            </Card>
          )}
        </Col>
      </Row>

      {/* MODAL ĐỂ EDIT (UPDATE) */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Edit {orchid.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <OrchidForm
            initialValues={orchid} // <-- Truyền data hiện tại vào form
            onSubmit={handleUpdate} // <-- Truyền hàm update
          />
        </Modal.Body>
      </Modal>
    </Container>
  );
}

export default OrchidDetail;