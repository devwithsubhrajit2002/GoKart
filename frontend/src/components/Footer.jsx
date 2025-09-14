import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className='footer-color'>
      <Container>
        
        <Row>
          <Col className='text-center py-3'>
            <p>GoKart &copy; {currentYear}</p>
          </Col>
        </Row>
               
      </Container>
      </div>
    </footer>
  );
};
export default Footer;