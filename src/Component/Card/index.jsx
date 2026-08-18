import { Card, Container, Row, Col } from "react-bootstrap";
import { restaurants } from "../../Data/data";
import "../../CSS/card.css";

export function PersonCard() {
  return (
    <Container className="mt-4">
      <Row lg={3}>
        {restaurants.map((item, index) => (
          <Col className="five-col mb-4" key={index}>
            <Card className="product-card">
              <Card.Img
                variant="top"
                src={item.image_url}
                className="product-image"
                style={{zIndex:"0"}}
              ></Card.Img>
              <span 
                    style={{
                      zIndex:"1",
                      color:"white",
                      paddingLeft:"2%",
                      marginTop:"-30px",
                      width:"70px",
                      backgroundColor: "blue",
                      fontSize: "14px",
                      whiteSpace: "nowrap",
                    }}>{item.offer}</span>
              

              <Card.Body>
                <Card.Title className="d-flex justify-content-between align-items-start">
                  <span>{item.restaurant_name}</span>

                  <span
                    className="px-2 py-1 rounded text-white"
                    style={{
                      backgroundColor: "green",
                      fontSize: "14px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.rating} ★
                  </span>
                </Card.Title>

                <Card.Text style={{display:"flex"}}><span className="card-description" style={{textOverflow: 'ellipsis',overflow:"hidden",width:"150px"}}>
                  {item.cuisines.join(", ")}</span>
                  <div style={{marginLeft:"22%"}}>
                    <span style={{color:"",fontSize:"12"}}>{item.cost_for_one+" for one"}</span><br />
                    <span style={{marginLeft:"45%"}}>{item.delivery_time}</span>
                    </div>
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}