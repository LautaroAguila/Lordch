import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button, Modal, Form } from "react-bootstrap";
import { useAuth } from "../../../context/AuthContext";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../../firebase/config";
import "./ProductsCatalog.css";

const ProductsCatalog = () => {
  const { role } = useAuth();
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);

  // 🔄 Cargar productos desde Firestore
  useEffect(() => {
    const fetchProducts = async () => {
      const querySnapshot = await getDocs(collection(db, "products"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setProducts(data);
    };

    fetchProducts();
  }, []);

  // 📸 Convertir imagen a Base64
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setNewProduct({ ...newProduct, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  // ➕ Agregar nuevo producto
  const handleAddProduct = async (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.description || !newProduct.image) return;
    setLoading(true);

    try {
      const docRef = await addDoc(collection(db, "products"), newProduct);
      setProducts([...products, { id: docRef.id, ...newProduct }]);
      setNewProduct({ name: "", description: "", image: "" });
      setShowModal(false);
    } catch (error) {
      console.error("Error al agregar producto:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✏️ Editar producto
  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setNewProduct({
      name: product.name,
      description: product.description,
      image: product.image,
    });
    setShowModal(true);
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    if (!editingProduct) return;

    setLoading(true);
    try {
      const docRef = doc(db, "products", editingProduct.id);
      await updateDoc(docRef, newProduct);

      setProducts((prev) =>
        prev.map((p) => (p.id === editingProduct.id ? { ...p, ...newProduct } : p))
      );

      setEditingProduct(null);
      setNewProduct({ name: "", description: "", image: "" });
      setShowModal(false);
    } catch (error) {
      console.error("Error al actualizar producto:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🗑️ Eliminar producto
  const handleDeleteProduct = async (id) => {
    if (!window.confirm("¿Seguro que querés eliminar este producto?")) return;

    try {
      await deleteDoc(doc(db, "products", id));
      setProducts(products.filter((p) => p.id !== id));
    } catch (error) {
      console.error("Error al eliminar producto:", error);
    }
  };

  return (
    <section className="py-5 bg-light">
      <Container>
        <h2 className="fw-bold text-center mb-5">Nuestros Productos</h2>
        <Row className="g-4 justify-content-center">
          {products.map((p) => (
            <Col key={p.id} xs={12} sm={6} md={4}>
              <Card className="product-card border-0 shadow-sm h-100 text-center p-3 position-relative">
                {role === "admin" && (
                  <div className="position-absolute top-0 end-0 p-2 d-flex gap-2">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      onClick={() => handleEditProduct(p)}
                    >
                      ✏️
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDeleteProduct(p.id)}
                    >
                      🗑️
                    </Button>
                  </div>
                )}
                <div className="overflow-hidden rounded-4">
                  <Card.Img
                    variant="top"
                    src={p.image}
                    className="img-fluid product-img"
                    alt={p.name}
                    style={{ objectFit: "cover", height: "250px" }}
                  />
                </div>
                <Card.Body>
                  <Card.Title className="fw-bold mt-3">{p.name}</Card.Title>
                  <Card.Text>{p.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}

          {/* Card para agregar nuevo producto */}
          {role === "admin" && (
            <Col xs={12} sm={6} md={4}>
              <Card
                className="product-card border-0 shadow-sm h-100 text-center p-3 d-flex justify-content-center align-items-center add-card"
                onClick={() => {
                  setEditingProduct(null);
                  setNewProduct({ name: "", description: "", image: "" });
                  setShowModal(true);
                }}
                style={{
                  cursor: "pointer",
                  background: "rgba(240,240,240,0.6)",
                  border: "2px dashed #aaa",
                }}
              >
                <h1 className="display-5 text-muted">+</h1>
                <h5 className="text-muted">Agregar producto</h5>
              </Card>
            </Col>
          )}
        </Row>

        {/* Modal para agregar/editar */}
        <Modal show={showModal} onHide={() => setShowModal(false)} centered>
          <Modal.Header closeButton>
            <Modal.Title>
              {editingProduct ? "Editar producto" : "Agregar nuevo producto"}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}>
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label>Nombre del producto</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Ej: Producto Premium"
                  value={newProduct.name}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, name: e.target.value })
                  }
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formDescription">
                <Form.Label>Descripción</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Breve descripción..."
                  value={newProduct.description}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      description: e.target.value,
                    })
                  }
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formImage">
                <Form.Label>Imagen del producto</Form.Label>
                <Form.Control
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                />
                {newProduct.image && (
                  <div className="text-center mt-3">
                    <img
                      src={newProduct.image}
                      alt="preview"
                      style={{
                        width: "100%",
                        maxHeight: "200px",
                        objectFit: "cover",
                        borderRadius: "10px",
                      }}
                    />
                  </div>
                )}
              </Form.Group>

              <div className="text-center">
                <Button
                  variant="primary"
                  type="submit"
                  disabled={loading}
                  className="rounded-pill px-4"
                >
                  {loading
                    ? "Guardando..."
                    : editingProduct
                    ? "Guardar cambios"
                    : "Guardar producto"}
                </Button>
              </div>
            </Form>
          </Modal.Body>
        </Modal>
      </Container>
    </section>
  );
};

export default ProductsCatalog;
