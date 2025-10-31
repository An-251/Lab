// src/App.jsx

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Orchids from './components/Orchids.jsx';
import OrchidDetail from './components/OrchidDetail.jsx';
import Contact from './components/Contact.jsx';
import About from './components/About.jsx';
import Natural from './components/Natural.jsx';
import { Container, Navbar, Nav, Form } from 'react-bootstrap';
import { useTheme } from './context/ThemeContext.jsx';
import Profile from './components/Profile';
import AddOrchid from './components/AddOrchid.jsx'; // <-- 1. IMPORT COMPONENT MỚI
import Login from './components/Login.jsx';       // <-- 2. IMPORT COMPONENT MỚI

function App() {
  const { theme, toggleTheme } = useTheme();
  const footerBgClass = theme === 'dark' ? 'bg-dark' : 'bg-light';

  return (
    <Router>
      <div data-bs-theme={theme} style={{ 
        minHeight: '100vh',
        background: theme === 'dark' 
          ? 'linear-gradient(135deg, #000000ff 0%, #000000ff 100%)' 
          : 'linear-gradient(135deg, #ffffff 0%, #ffffffff 100%)'
      }}>
        <Navbar 
          bg={theme === 'dark' ? 'dark' : 'light'} 
          variant={theme} 
          expand="lg"
          className="mb-4"
        >
          <Container>
            <Navbar.Brand as={Link} to="/">
               Orchid Labs
            </Navbar.Brand>
            
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link as={Link} to="/">Home</Nav.Link>
                <Nav.Link as={Link} to="/add">Add New</Nav.Link> {/* <-- 3. THÊM LINK "ADD" */}
                <Nav.Link as={Link} to="/about">About</Nav.Link>
                <Nav.Link as={Link} to="/natural">Natural</Nav.Link>
                <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
                <Nav.Link as={Link} to="/profile">Profile</Nav.Link>
              </Nav>
              
              {/* 4. THÊM LINK "LOGIN" Ở BÊN PHẢI */}
              <Nav className="ms-auto">
                <Nav.Link as={Link} to="/login">Login</Nav.Link>
              </Nav>

              {/* 5. Thêm ms-2 (margin-left) để nút login không dính vào nút theme */}
              <Form className="ms-2"> 
                <Form.Check
                  type="switch"
                  id="theme-switch"
                  label={theme === 'light' ? '☀️' : '🌙'}
                  checked={theme === 'dark'}
                  onChange={toggleTheme}
                />
              </Form>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        <Routes>
          <Route path="/" element={
            <Container>
              <div className="text-center mb-4">
                <h1> Orchid Collection</h1>
                <p className="text-muted">Explore our curated collection of beautiful orchids from around the world</p>
              </div>
              <Orchids />
            </Container>
          } />
          
          {/* 6. SỬA ROUTING */}
          {/* File OrchidList của bạn đang link tới /detail/:id, nên ta dùng route này */}
          <Route path="/detail/:id" element={<OrchidDetail />} />
          {/* Xóa route /orchid/:id bị trùng lặp, không cần thiết */}
          {/* <Route path="/orchid/:id" element={<OrchidDetail />} /> */} 

          {/* 7. THÊM ROUTE CHO CÁC TRANG MỚI */}
          <Route path="/add" element={<AddOrchid />} />
          <Route path="/login" element={<Login />} />

          <Route path="/about" element={<About />} />
          <Route path="/natural" element={<Natural />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>

        {/* FOOTER */}
        <footer className={`mt-5 py-4 ${footerBgClass}`}>
          <Container>
            <div className="text-center">
              <p className="text-muted mb-0"> 
                Orchid Labs
              </p>
            </div>
          </Container>
        </footer>
      </div>
    </Router>
  );
}

export default App;