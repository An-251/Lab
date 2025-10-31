import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Modal, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { ListOfOrchids } from '../data/ListOfOrchids';

const Natural = () => {
  const [showModal, setShowModal] = useState(false);
  const [selectedOrchid, setSelectedOrchid] = useState(null);
  const navigate = useNavigate();

  // Filter only natural orchids (isNatural = true)
  const naturalOrchids = ListOfOrchids.filter(orchid => orchid.isNatural === true);

  const handleShowModal = (orchid) => {
    setSelectedOrchid(orchid);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedOrchid(null);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<span key={i} style={{ color: '#ffc107' }}>★</span>);
      } else if (i - 0.5 <= rating) {
        stars.push(<span key={i} style={{ color: '#ffc107' }}>★</span>);
      } else {
        stars.push(<span key={i} style={{ color: '#ccc' }}>☆</span>);
      }
    }
    return stars;
  };

  return (
    <Container className="my-5">
      {/* Header Section */}
      <div className="text-center mb-5">
        <h1 className="text-success">Natural Orchids</h1>
        <p className="text-muted">
          Discover wild orchids in their natural habitat - untouched by cultivation
        </p>
        <Badge bg="success">
          {naturalOrchids.length} Natural Species
        </Badge>
      </div>
      {/* Natural Orchids Grid */}
      <Row>
        {naturalOrchids.map((orchid) => (
          <Col md={6} lg={4} key={orchid.Id} className="mb-4">
            <Card className="h-100">
              <Card.Img 
                variant="top" 
                src={orchid.image} 
                alt={orchid.name}
                style={{ height: '250px', objectFit: 'cover' }}
              />

              <Card.Body>
                <Card.Title className="text-success">{orchid.name}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">
                  {orchid.category}
                </Card.Subtitle>
                
                <div className="mb-2">
                  {renderStars(orchid.rating)}
                  <span className="ms-2 text-muted">({orchid.rating})</span>
                </div>

                <div className="mb-3">
                  <small className="text-muted d-block">
                    Origin: {orchid.origin}
                  </small>
                  <small className="text-muted d-block">
                    Color: {orchid.color}
                  </small>
                  <small className="text-muted">
                    {orchid.numberOfLike} likes
                  </small>
                </div>

                {orchid.isSpecial && (
                  <Badge bg="warning" className="me-2">Special</Badge>
                )}
                <Badge bg="success">Natural</Badge>

                <div className="mt-3 d-flex gap-2">
                  <Button 
                    variant="outline-success" 
                    size="sm"
                    onClick={() => handleShowModal(orchid)}
                  >
                    Quick View
                  </Button>
                  <Button 
                    variant="success" 
                    size="sm"
                    onClick={() => navigate(`/detail/${orchid.Id}`)}
                  >
                    Details
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Quick View Modal */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        {selectedOrchid && (
          <>
            <Modal.Header closeButton>
              <Modal.Title className="text-success">
                {selectedOrchid.name}
                {selectedOrchid.isSpecial && (
                  <Badge bg="warning" className="ms-2">Special</Badge>
                )}
                <Badge bg="success" className="ms-2">Natural</Badge>
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Row>
                <Col md={6}>
                  <img 
                    src={selectedOrchid.image} 
                    alt={selectedOrchid.name}
                    className="img-fluid rounded"
                    style={{ width: '100%', height: '300px', objectFit: 'cover' }}
                  />
                </Col>
                <Col md={6}>
                  <h5>Natural Beauty Details</h5>
                  <hr />
                  <p><strong>Category:</strong> {selectedOrchid.category}</p>
                  <p><strong>Origin:</strong> {selectedOrchid.origin}</p>
                  <p><strong>Color:</strong> {selectedOrchid.color}</p>
                  <div className="mb-3">
                    <strong>Rating: </strong>
                    {renderStars(selectedOrchid.rating)}
                    <span className="ms-2">({selectedOrchid.rating})</span>
                  </div>
                  <p>
                    <strong>{selectedOrchid.numberOfLike}</strong> people love this orchid
                  </p>
                  
                  {selectedOrchid.video && (
                    <div className="mt-4">
                      <h6>Watch in Nature:</h6>
                      <div className="ratio ratio-16x9">
                        <iframe
                          src={selectedOrchid.video}
                          title={`${selectedOrchid.name} video`}
                          allowFullScreen
                        ></iframe>
                      </div>
                    </div>
                  )}
                </Col>
              </Row>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleCloseModal}>
                Close
              </Button>
              <Button 
                variant="success" 
                onClick={() => {
                  handleCloseModal();
                  navigate(`/detail/${selectedOrchid.Id}`);
                }}
              >
                View Full Details
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>

      {/* No Results */}
      {naturalOrchids.length === 0 && (
        <Row>
          <Col className="text-center py-5">
            <h4 className="text-muted">No Natural Orchids Found</h4>
            <p className="text-muted">There are currently no natural orchids in our collection.</p>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default Natural;