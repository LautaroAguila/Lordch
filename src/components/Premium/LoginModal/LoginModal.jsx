import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../../firebase/config";
import { EmojiSmile } from "react-bootstrap-icons";
import "./LoginModal.css";

const LoginModal = ({ show, handleClose }) => {
  const [activeTab, setActiveTab] = useState("guest");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      handleClose();
    } catch (err) {
      setError("❌ Email o contraseña incorrectos");
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered backdrop="static">
      <div
        className="login-card p-4 mx-auto"
        style={{
          width: "100%",
          maxWidth: "420px",
          borderRadius: "20px",
        }}
      >
        {/* Tabs */}
        <div className="d-flex justify-content-around mb-4">
          <button
            className={`tab-btn ${activeTab === "guest" ? "active" : ""}`}
            onClick={() => setActiveTab("guest")}
          >
            Invitado
          </button>
          <button
            className={`tab-btn ${activeTab === "admin" ? "active" : ""}`}
            onClick={() => setActiveTab("admin")}
          >
            Admin
          </button>
        </div>

        {/* Contenido */}
        <div className="fade-container">
          {activeTab === "guest" ? (
            <div key="guest" className="text-center fade-in">
              <EmojiSmile size={60} className="text-warning mb-3" />
              <h5 className="fw-bold mb-3">¡Bienvenido!</h5>
              <p className="text-muted px-3">
                Disfrutá de nuestro sitio, conocé nuestros productos y descubrí quiénes somos.
              </p>
              <Button
                variant="primary"
                onClick={handleClose}
                className="rounded-pill px-4 mt-3"
              >
                Entrar como invitado
              </Button>
            </div>
          ) : (
            <div key="admin" className="fade-in">
              <h5 className="fw-bold text-center mb-3">
                Inicio de Sesión (Admin)
              </h5>
              <Form onSubmit={handleLogin}>
                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Ingrese su correo"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formPassword">
                  <Form.Label>Contraseña</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Ingrese su contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Form.Group>

                {error && (
                  <p className="text-danger small text-center">{error}</p>
                )}

                <div className="d-flex justify-content-center">
                  <Button
                    type="submit"
                    variant="primary"
                    className="rounded-pill px-4 mt-2"
                  >
                    Ingresar
                  </Button>
                </div>
              </Form>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
};

export default LoginModal;
