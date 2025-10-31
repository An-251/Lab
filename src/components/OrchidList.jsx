import React, { useState } from 'react';
import { Card, Col, Row, Badge, Button, Modal } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import './OrchidList.css';

const renderRating = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars.push(<span key={i} className="star filled">★</span>);
        } else if (i - 0.5 <= rating) {
            stars.push(<span key={i} className="star half-filled">★</span>);
        } else {
            stars.push(<span key={i} className="star">☆</span>);
        }
    }
    return stars;
};

export default function OrchidList({ orchids = [] }) {
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);
    const [selectedOrchid, setSelectedOrchid] = useState(null);

    const handleShowModal = (orchid) => {
        setSelectedOrchid(orchid);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedOrchid(null);
    };

    const handleViewDetails = (orchid) => {
        navigate(`/detail/${orchid.id}`); // Sửa từ Id thành id
    }; 

    return (
        <>
            <Row xs={1} sm={2} md={3} lg={4} className="g-4">
                {orchids.map((orchid) => (
                    <Col key={orchid.id}> {/* Sửa từ Id thành id */}
                        <Card className="h-100 orchid-card">
                            {orchid.isSpecial && (
                                <Badge bg="danger" className="special-badge">
                                    Special
                                </Badge>
                            )}
                            <Card.Img 
                                variant="top" 
                                src={orchid.image} 
                                className="orchid-image"
                            />
                            <Card.Body className="d-flex flex-column">
                                <Card.Title>{orchid.name}</Card.Title>
                                <Card.Text>
                                    <em>{orchid.category}</em>
                                </Card.Text>
                                <div className="rating-container">
                                    {renderRating(orchid.rating)}
                                </div>
                                <div className="mt-auto d-flex gap-2">
                                    <Button 
                                        variant="outline-primary" 
                                        size="sm"
                                        onClick={() => handleShowModal(orchid)}
                                    >
                                        Quick View
                                    </Button>
                                    <Button 
                                        variant="primary" 
                                        size="sm"
                                        onClick={() => handleViewDetails(orchid)}
                                    >
                                        Details
                                    </Button>
                                </div>
                            </Card.Body>
                            <Card.Footer>
                                <small className="text-muted">Origin: {orchid.origin}</small>
                            </Card.Footer>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Modal for Quick View */}
            {selectedOrchid && (
                <Modal show={showModal} onHide={handleCloseModal} size="lg" centered>
                    <Modal.Header closeButton>
                        <Modal.Title>{selectedOrchid.name}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Row>
                            <Col md={6}>
                                <img 
                                    src={selectedOrchid.image} 
                                    alt={selectedOrchid.name}
                                    className="img-fluid rounded"
                                />
                            </Col>
                            <Col md={6}>
                                <p><strong>Category:</strong> {selectedOrchid.category}</p>
                                <p><strong>Origin:</strong> {selectedOrchid.origin}</p>
                                <p><strong>Color:</strong> {selectedOrchid.color}</p>
                                <p><strong>Rating:</strong> {selectedOrchid.rating} / 5</p>
                                <p><strong>Special:</strong> {selectedOrchid.isSpecial ? 'Yes' : 'No'}</p>
                                <p><strong>Natural:</strong> {selectedOrchid.isNatural ? 'Yes' : 'No'}</p>
                                <p><strong>Likes:</strong> {selectedOrchid.numberOfLike}</p>
                            </Col>
                        </Row>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleCloseModal}>
                            Close
                        </Button>
                        <Button variant="primary" onClick={() => {
                            handleCloseModal();
                            handleViewDetails(selectedOrchid);
                        }}>
                            View Full Details
                        </Button>
                    </Modal.Footer>
                </Modal>
            )}
        </>
    );
}