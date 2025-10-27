import React, { useState } from "react";
import { registerAdmin } from "../../firebase/registerAdmin";
import { Button, Form, Card } from "react-bootstrap";

const AdminRegisterForm = ({ visible }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  if (!visible) return null; // no se muestra si visible = false

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerAdmin(email, password);
      setMessage(`✅ Usuario admin registrado: ${email}`);
      setEmail("");
      setPassword("");
    } catch (error) {
      setMessage(`❌ Error: ${error.message}`);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <Card
        className="p-4 shadow-lg"
        style={{
          width: "400px",
          borderRadius: "20px",
          backdropFilter: "blur(12px)",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
        }}
      >
        <h4 className="text-center mb-4">Registrar nuevo Admin</h4>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Correo del admin"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              type="password"
              placeholder="Contraseña inicial"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Button type="submit" variant="primary" className="w-100 rounded-pill">
            Registrar Admin
          </Button>
        </Form>

        {message && (
          <p className="text-center mt-3 small">
            {message}
          </p>
        )}
      </Card>
    </div>
  );
};

export default AdminRegisterForm;
