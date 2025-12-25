import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Card } from "react-bootstrap";
import product from "./product";

const firstName = "Ghazi Ben Ghanem"; 

function App() {
  return (
    <>
      <div className="App">

        <Card style={{ width: "22rem", margin: "20px auto" }}>
          <Card.Img variant="top" src={product.image} />
          <Card.Body>
            <Card.Title>{product.name}</Card.Title>
            <Card.Subtitle className="mb-2 text-muted">
              ${product.price}
            </Card.Subtitle>
            <Card.Text>{product.description}</Card.Text>
          </Card.Body>
        </Card>

        <h2 style={{ textAlign: "center" }}>
          Hello {firstName ? firstName : "there !"}
        </h2>

        {firstName && (
          <img
            src="https://via.placeholder.com/200"
            alt="welcome"
            style={{ display: "block", margin: "10px auto" }}
          />
        )}
      </div>
    </>
  );
}

export default App;
