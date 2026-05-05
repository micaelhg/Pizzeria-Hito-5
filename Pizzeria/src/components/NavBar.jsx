import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import "./coloresInstitucionales.css";
import { valorCL } from "../utils/valorCL";
import { Link } from "react-router";

function Nbar() {
  const total = 25000;
  const token = false;
  return (
    <>
      <Navbar className="red-1" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">
            <img src="/img/logo.png" alt="logo" width={50} />
          </Navbar.Brand>
          <Nav className="me-auto fw-bold fs-5 ">
            <Nav.Link as={Link} to="/home">
              🍕 Home
            </Nav.Link>
            <Nav.Link
            as={Link} to="/profile"
            className={token == false ? "d-none" : null} //Operador ternario
            >
              🔓 Profile
            </Nav.Link>{" "}
            <Nav.Link
              href="#Logout"
              className={token == false ? "d-none" : null}
            >
              🔒 Logout
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/login"
              className={token == true ? "d-none" : null}
            >
              🔐 Login
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/register"
              className={token == true ? "d-none" : null}
            >
              🔐 Register
            </Nav.Link>
          </Nav>
          <Nav className="fw-bold fs-5 ">
            <Nav.Link as={Link} to="/cart" className="rounded yellowbg">
              🛒 Total: $ {valorCL(total)}
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </>
  );
}

export default Nbar;
