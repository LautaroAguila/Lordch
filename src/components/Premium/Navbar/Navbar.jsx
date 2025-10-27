import React, { useState, useEffect } from "react";
import { Navbar, Nav, Container, Button, Image } from "react-bootstrap";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "../../../firebase/config";
import LoginModal from "../LoginModal/LoginModal";
import "./NavbarComponent.css";

const NavbarComponent = () => {
  const [showModal, setShowModal] = useState(false);
  const [user, setUser] = useState(null);

  const handleShow = () => setShowModal(true);
  const handleClose = () => setShowModal(false);

  // 🔄 Escucha de estado de sesión
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    // 🔐 Cierra sesión al cerrar pestaña o recargar
    const handleBeforeUnload = () => {
      signOut(auth);
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      unsubscribe();
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  // 🚪 Función para cerrar sesión manualmente
  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <>
      <Navbar bg="light" expand="lg" className="shadow-sm py-3 rounded">
        <Container>
          {/* 🏷 Logo o nombre */}
          <Navbar.Brand href="#" className="fw-bold">
            MiEmpresa
          </Navbar.Brand>

          {/* Botón hamburguesa */}
          <Navbar.Toggle aria-controls="basic-navbar-nav" />

          <Navbar.Collapse id="basic-navbar-nav" className="justify-content-between">
            {/* 🌐 Links principales */}
            <Nav className="mx-auto text-center">
              <Nav.Link href="#home">Inicio</Nav.Link>
              <Nav.Link href="#servicios">Servicios</Nav.Link>
              <Nav.Link href="#productos">Productos</Nav.Link>
              <Nav.Link href="#contacto">Contacto</Nav.Link>
            </Nav>

            {/* 👤 Login o Logout */}
            <div className="d-lg-flex justify-content-end align-items-center">
              {!user ? (
                <Button
                  variant="light"
                  className="p-0 border-0 rounded-circle d-block mx-auto mt-3 mt-lg-0"
                  style={{ width: "45px", height: "45px" }}
                  onClick={handleShow}
                >
                  <Image
                    src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
                    alt="user"
                    roundedCircle
                    fluid
                  />
                </Button>
              ) : (
                <Button
                  variant="outline-danger"
                  className="rounded-pill px-3 mt-3 mt-lg-0 mx-auto d-block"
                  onClick={handleLogout}
                >
                  Cerrar sesión
                </Button>
              )}
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Modal de login */}
      <LoginModal show={showModal} handleClose={handleClose} />
    </>
  );
};

export default NavbarComponent;
