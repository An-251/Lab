import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { ListOfOrchids } from '../data/ListOfOrchids'; // Keep this import for dynamic counting

const About = () => {
    const totalSpecies = ListOfOrchids.length; // 16

    return (
        <Container className="my-5">
            <Row className="justify-content-center">
                <Col md={10} lg={8}>
                    
                    <Card className="shadow-lg border-0">
                        <Card.Body className="p-4 p-md-5">

                            {/* Header Section */}
                            <div className="text-center mb-5">
                                <h1 className="display-5 fw-bold text-primary">About Orchid Labs Collection</h1>
                                <p className="lead text-muted mt-3">
                                    Discover the incredible diversity and beauty of orchids from around the world.
                                </p>
                            </div>

                            <Row className="g-4">
                                {/* Mission Section */}
                                <Col md={6}>
                                    <h3 className=" mb-3 border-bottom pb-2"> Our Mission</h3>
                                    <p>
                                        We are dedicated to **preserving and showcasing** the incredible diversity of orchids. Our collection features **{totalSpecies} carefully selected species** from around the globe, each possessing unique characteristics and beauty.
                                    </p>
                                    <p>
                                        Through our digital platform, we aim to **educate and inspire** orchid enthusiasts while actively promoting **conservation efforts** for these magnificent flowers.
                                    </p>
                                </Col>

                                {/* Special Features Section */}
                                <Col md={6}>
                                    <h3 className=" mb-3 border-bottom pb-2"> What Makes Us Special</h3>
                                    <ul className="list-unstyled">
                                        <li className="mb-2"> A curated collection of **{totalSpecies} diverse orchid species**.</li>
                                        <li className="mb-2"> High-quality images and **educational videos**.</li>
                                        <li className="mb-2"> Detailed biological information about each species.</li>
                                        <li className="mb-2"> Focus on both **natural** and **cultivated** varieties.</li>
                                    </ul>
                                </Col>
                            </Row>
                            
                        </Card.Body>
                    </Card>
                    
                </Col>
            </Row>
        </Container>
    );
};

export default About;