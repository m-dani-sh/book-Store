import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { LinkContainer } from 'react-router-bootstrap';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import './style.css'; // Import your custom CSS file
import { Context } from '../App';

function Header({ onSearch }) {
  const [login, setLogin] = useContext(Context);
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const user = localStorage.getItem('user');

  // Check if user is logged in from localStorage
  useEffect(() => {
    if (!user) {
      // alert('You are not logged in!');
      // navigate('/login'); // Redirect to login page if not logged in
    } else {
      setLogin(true); // Set login to true if user exists
    }
  }, [user, navigate, setLogin]);

  const handleChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    onSearch(value);
  };

  const handleLogoutClick = () => {
    localStorage.removeItem('user');
    setLogin(false);
    navigate('/login');
  };

  const handleLoginClick = () => {
    navigate('/login');
  };

  const handleSignupClick = () => {
    navigate('/signup');
  };

  return (
    <Navbar className="custom-navbar py-3" variant="dark" expand="md">
      <Container>
        <LinkContainer to="/">
          <Navbar.Brand>BookStore</Navbar.Brand>
        </LinkContainer>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="me-auto">
            <LinkContainer to="/createbook">
              <Nav.Link>Create Book</Nav.Link>
            </LinkContainer>
            <LinkContainer to="/contact">
              <Nav.Link>Contact Us</Nav.Link>
            </LinkContainer>
          </Nav>
          
          {location.pathname === "/" && ( // Show search bar only on home page
            <Form className="d-flex">
              <Form.Control
                type="text"
                placeholder="Search"
                value={searchValue}
                onChange={handleChange}
                className="mr-sm-2 search-box"
              />
            </Form>
          )}

          {!login ? (
            <>
              <Button variant="light" onClick={handleLoginClick} className="ms-2 ms-md-3">Login</Button>
              <Button variant="light" onClick={handleSignupClick} className="ms-2 ms-md-3">Signup</Button>
            </>
          ) : (
            <Button variant="light" onClick={handleLogoutClick}>Logout</Button>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
