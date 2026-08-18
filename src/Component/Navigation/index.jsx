import { Navbar,Nav } from "react-bootstrap";
import { logo } from "../../Data/data";
export function Navigation()
{
    return(
    <Navbar bg="light" data-bs-theme="light">
          <Navbar.Brand style={{marginLeft:"20x"}}><img
          style={{marginLeft:"20x"}}
              src={logo}
              width="80"
              height="30"
              className="d-inline-block align-top"
              alt="Zomato logo"
            /></Navbar.Brand>
          <Nav className="me-auto" style={{marginLeft:"60%"}}>
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/explore">Explore options Near me</Nav.Link>
            <Nav.Link href="/contact">Contact Us</Nav.Link>
            <Nav.Link href="/login">Login</Nav.Link>
          </Nav>
      </Navbar>
    )
}