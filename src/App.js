// src/App.js
// import React from 'react';
import { Container, Navbar, Nav, Card, Row, Col } from 'react-bootstrap';

function App() {
  return (
    <>
      <div className="App">
        {/* Navbar */}
        <Navbar bg="primary" variant="dark" expand="lg">
          <Container>
            <Navbar.Brand href="#">Notre TUNISIE</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#">Accueil</Nav.Link>
                <Nav.Link href="#">Nos Circuits</Nav.Link>
                <Nav.Link href="#">À propos</Nav.Link>
                <Nav.Link href="#">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Header */}
        <header className="text-center my-4">
          <h1>Bienvenue sur notre plateforme de réservation</h1>
          <p>Présentation de nos circuits</p>
        </header>

        {/* Cards */}
        <Container>
          <Row>
            <Col md={3} className="mb-3">
              <Card className='tour-card h-100'>
                <Card.Img
                  variant="top"
                  src="/SUD.jpg"
                  style={{ height: '200px', objectFit: 'cover' }}
                  />
                <Card.Body>
                  <Card.Title style={{ color: '#0d6efd', fontWeight: 700}}>
                    Circuit SUD de la Tunisie</Card.Title>
                  <Card.Text style={{ color: '#555', lineHeight: '1.6'}}>
                    <strong> Durée: </strong> 4-6 Jours <br />
                    <strong> Thème: </strong> Désert, Oasis, Patrimoine Berbère <br />
                    <strong> Itinéraire: </strong> Tataouine, Douz, Ksar Ghilane, Tozeur, Chott el Jerid <br /> 
                  </Card.Text>
                  <div className='d-flex justify-content-center'>
                  <button className='btn btn-primary mt-3'>Réserver Maintenant</button>
                </div>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3} className="mb-3">
              <Card className='tour-card h-100'>
                <Card.Img
                  variant="top"
                  src="/Bizerte.jpg"
                  style={{ height: '200px', objectFit: 'cover' }}
                  />
                <Card.Body>
                  <Card.Title style={{ color: '#0d6efd', fontWeight: 700}}>
                    Circuit NORD de la Tunisie</Card.Title>
                  <Card.Text style={{ color: '#555', lineHeight: '1.6'}}>
                    <strong> Durée: </strong> 3-5 Jours <br />
                    <strong> Thème: </strong> Histroire, Mer, Verdure <br />
                    <br/>
                    <strong> Itinéraire: </strong> Tunis, Carthage, Sidi Bousaid, Bizerte, Ain Drahem <br />
                  </Card.Text>
                   <div className='d-flex justify-content-center'>
                  <button className='btn btn-primary mt-3'>Réserver Maintenant</button>
                </div>
                </Card.Body>
              </Card>
            </Col>

            <Col md={3} className="mb-3">
              <Card className='tour-card h-100'>
                <Card.Img
                  variant="top"
                  src="/H.jpg"
                  style={{ height: '200px', objectFit: 'cover' }}
                  />
                <Card.Body>
                  <Card.Title style={{ color: '#0d6efd', fontWeight: 700}}>
                    Cicruit EST de la Tunisie</Card.Title>
                  <Card.Text style={{ color: '#555', lineHeight: '1.6'}}>
                    <strong> Durée: </strong> 4-6 Jours <br />
                    <strong> Thème: </strong> Plage, Civilisation romaine, villes côtières <br />
                    <strong> Itinéraire: </strong> Hammamet, Sousse, Monastir, El Djem, Mahdia, Sfax <br /> 
                  </Card.Text>
                   <div className='d-flex justify-content-center'>
                  <button className='btn btn-primary mt-3'>Réserver Maintenant</button>
                </div>
                </Card.Body>
              </Card>
            </Col>

             <Col md={3} className="mb-3">
              <Card className='tour-card h-100'>
                <Card.Img
                  variant="top"
                  src="/OUEST.jpeg"
                  style={{ height: '200px', objectFit: 'cover' }}
                  />
                <Card.Body>
                  <Card.Title style={{ color: '#0d6efd', fontWeight: 700}}>
                    Circuit OUEST de la Tunisie
                  </Card.Title>
                  <Card.Text style={{ color: '#555', lineHeight: '1.6'}}>
                    <strong> Durée: </strong> 3-5 Jours <br />
                    <strong> Thème: </strong> Montagne, Sites antiques, Tunisie Profonde <br />
                    <strong> Itinéraire: </strong> Dogga, Testour, Le Kef, Table de Jugurtha, Kasserine <br /> 

                    </Card.Text>
                     <div className='d-flex justify-content-center'>
                  <button className='btn btn-primary mt-3'>Réserver Maintenant</button>
                </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
    </>
  );
}

export default App;
