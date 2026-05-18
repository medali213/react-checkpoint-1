import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

import { Navbar, Container, Nav, Card, Button } from 'react-bootstrap';

function App() {
  return (
    <>
      <div className="App">

        {/* Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#">My React App</Navbar.Brand>

            <Navbar.Toggle aria-controls="basic-navbar-nav" />

            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#">Home</Nav.Link>
                <Nav.Link href="#">About</Nav.Link>
                <Nav.Link href="#">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Heading */}
        <Container className="mt-4">
          <h1 className="text-center mb-4">
            Welcome to React Bootstrap
          </h1>

          {/* Cards */}
          <div className="d-flex justify-content-around flex-wrap">

            <Card style={{ width: '18rem' }} className="mb-3">
              <Card.Body>
                <Card.Title>Card One</Card.Title>
                <Card.Text>
                  This is the first card.
                </Card.Text>
                <Button variant="primary">
                  Learn More
                </Button>
              </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }} className="mb-3">
              <Card.Body>
                <Card.Title>Card Two</Card.Title>
                <Card.Text>
                  This is the second card.
                </Card.Text>
                <Button variant="success">
                  Learn More
                </Button>
              </Card.Body>
            </Card>

            <Card style={{ width: '18rem' }} className="mb-3">
              <Card.Body>
                <Card.Title>Card Three</Card.Title>
                <Card.Text>
                  This is the third card.
                </Card.Text>
                <Button variant="warning">
                  Learn More
                </Button>
              </Card.Body>
            </Card>

          </div>
        </Container>

      </div>
    </>
  );
}

export default App;