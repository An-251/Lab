import React from 'react';
import { Card, Container, Row, Col, Badge, Button } from 'react-bootstrap';
import '../SCSS/Profile.scss'; // Import SCSS cho giao diện profile

export default function Profile() {
  return (
    <Container className="py-5">
      <Row className="justify-content-center">
        <Col md={7} lg={6}>
          <Card className="profile-card shadow-lg">
            <Card.Body>
              <div className="text-center mb-3">
                <img
                  src="/images/avatar.jpg"
                  alt="Avatar"
                  className="profile-avatar mb-2"
                  width={120}
                  height={120}
                  style={{ borderRadius: '50%', objectFit: 'cover', border: '4px solid #6c63ff' }}
                />
                <h3 className="mb-0">Nguyễn Văn A</h3>
                <Badge bg="primary" className="mb-2">React Developer</Badge>
              </div>
              <Card.Text>
                <strong>Giới thiệu:</strong> <br />
                Xin chào! Tôi là sinh viên ngành Công nghệ thông tin, đam mê lập trình web, đặc biệt là ReactJS và UI/UX.<br /><br />
                <strong>Email:</strong> nguyenvana@example.com <br />
                <strong>Địa chỉ:</strong> Hà Nội, Việt Nam
              </Card.Text>
              <hr />
              <div>
                <strong>Kỹ năng:</strong>
                <ul>
                  <li>ReactJS, JavaScript, HTML, CSS/SCSS</li>
                  <li>Bootstrap, Responsive Design</li>
                  <li>Git, Figma, Photoshop</li>
                </ul>
              </div>
              <div className="mt-3 text-center">
                <Button
                  variant="outline-primary"
                  href="mailto:nguyenvana@example.com"
                  size="sm"
                  className="me-2"
                >
                  Gửi Email
                </Button>
                <Button
                  variant="outline-dark"
                  href="https://github.com/"
                  target="_blank"
                  size="sm"
                >
                  Github
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}