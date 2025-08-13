import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Image,
} from "react-bootstrap";
import { BiMap, BiEnvelope, BiPhone, BiSupport } from "react-icons/bi";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";
import waleed from "../images/waleed.png";
// import "../App.css";
//
const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you within 24 hours.");
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div
      style={{
        fontFamily: "'Montserrat', sans-serif",
        backgroundColor: "#f9fafb",
        minHeight: "100vh",
      }}
    >
      {/* Hero Header */}
      <div
        className="text-center py-6"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1505455184862-554165e5f6ba?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          padding: "6rem 1rem",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="display-3 fw-bold"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          We're Here for You
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="lead"
          style={{ maxWidth: "700px", margin: "0 auto", fontSize: "1.2rem" }}
        >
          Have a question, idea, or need support? Reach out — we respond within
          24 hours.
        </motion.p>
      </div>

      {/* Contact Info & Form */}
      <Container className="my-5">
        <Row className="g-5 align-items-start">
          {/* Left Side: Image & Contact Info */}
          <Col lg={5}>
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Image
                src={waleed}
                roundedCircle
                fluid
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "cover",
                  border: "5px solid #fff",
                  boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
                  marginBottom: "1.5rem",
                }}
              />
              <h5
                className="text-dark mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Need Help?
              </h5>
              <p className="text-muted mb-4">
                Our team is ready to assist with inquiries about donations,
                scholarships, family history, or technical support.
              </p>
            </motion.div>

            {/* Contact Info Cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <Card
                className="shadow-sm border-0 mb-4"
                style={{
                  borderRadius: "14px",
                  backgroundColor: "#274c77",
                  color: "white",
                }}
              >
                <Card.Body>
                  <h6 className="d-flex align-items-center mb-3">
                    <BiMap size={20} className="me-2" />{" "}
                    <strong>Address</strong>
                  </h6>
                  <p className="small mb-0">
                    123 Legacy Lane, H-8
                    <br />
                    Islamabad, Pakistan
                  </p>
                </Card.Body>
              </Card>

              <Card
                className="shadow-sm border-0 mb-4"
                style={{
                  borderRadius: "14px",
                  backgroundColor: "#3d5a80",
                  color: "white",
                }}
              >
                <Card.Body>
                  <h6 className="d-flex align-items-center mb-3">
                    <BiEnvelope size={20} className="me-2" />{" "}
                    <strong>Email</strong>
                  </h6>
                  <p className="small mb-0">
                    <a
                      href="mailto:help-FamilyHub@gmail.com"
                      className="text-white text-decoration-none"
                    >
                      help-FamilyHub@gmail.com
                    </a>
                  </p>
                </Card.Body>
              </Card>

              <Card
                className="shadow-sm border-0"
                style={{
                  borderRadius: "14px",
                  backgroundColor: "#4a6998",
                  color: "white",
                }}
              >
                <Card.Body>
                  <h6 className="d-flex align-items-center mb-3">
                    <BiPhone size={20} className="me-2" />{" "}
                    <strong>Phone</strong>
                  </h6>
                  <p className="small mb-0">
                    <a
                      href="tel:+92317625442"
                      className="text-white text-decoration-none"
                    >
                      +92 317 625442
                    </a>
                  </p>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>

          {/* Right Side: Contact Form */}
          <Col lg={7}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Card
                className="shadow-lg border-0"
                style={{
                  borderRadius: "16px",
                  overflow: "hidden",
                  backgroundColor: "#ffffff",
                }}
              >
                <Card.Body className="p-5">
                  <h3
                    className="fw-bold mb-4"
                    style={{
                      color: "#274c77",
                      fontFamily: "'Playfair Display', serif",
                    }}
                  >
                    Send a Message
                  </h3>
                  <Form onSubmit={handleSubmit}>
                    <Row>
                      <Col md={6} className="mb-3">
                        <Form.Label>Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                          required
                          style={{
                            borderRadius: "10px",
                            borderColor: "#d0e1e9",
                            padding: "10px 14px",
                          }}
                        />
                      </Col>
                      <Col md={6} className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@example.com"
                          required
                          style={{
                            borderRadius: "10px",
                            borderColor: "#d0e1e9",
                            padding: "10px 14px",
                          }}
                        />
                      </Col>
                    </Row>
                    <Row>
                      <Col md={6} className="mb-3">
                        <Form.Label>Phone</Form.Label>
                        <Form.Control
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+92 300 1234567"
                          required
                          style={{
                            borderRadius: "10px",
                            borderColor: "#d0e1e9",
                            padding: "10px 14px",
                          }}
                        />
                      </Col>
                    </Row>
                    <Form.Group className="mb-3">
                      <Form.Label>How Can We Help?</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={4}
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your inquiry..."
                        required
                        style={{
                          borderRadius: "10px",
                          borderColor: "#d0e1e9",
                          padding: "10px 14px",
                        }}
                      />
                    </Form.Group>
                    <Button
                      type="submit"
                      className="w-100 mt-3"
                      style={{
                        backgroundColor: "#274c77",
                        borderColor: "#274c77",
                        padding: "12px",
                        borderRadius: "10px",
                        fontWeight: "600",
                        fontSize: "1.1rem",
                        boxShadow: "0 6px 16px rgba(39, 76, 119, 0.3)",
                      }}
                    >
                      Submit Inquiry
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>

        {/* Google Maps */}
        <Row className="mt-5">
          <Col>
            <motion.h4
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-4"
              style={{
                color: "#274c77",
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Visit Us in Islamabad
            </motion.h4>
            <div
              style={{
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
                height: "400px",
                border: "1px solid #dee2e6",
              }}
            >
              <iframe
                title="FamilyHub Office Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3403.791802668394!2d73.0802183150839!3d33.68134158077927!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df952e017d0acd%3A0x5ce24ec5de524c2!2sH-8%2C%20Islamabad%2C%20Pakistan!5e0!3m2!1sen!2sus!4v1696784247552!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <footer
        className="text-center py-5"
        style={{
          backgroundColor: "#274c77",
          color: "white",
          marginTop: "5rem",
        }}
      >
        <Container>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <h5>FamilyHub</h5>
            <p className="mb-3">Preserving Legacy. Empowering Futures.</p>
            <div className="d-flex justify-content-center gap-4 mb-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white fs-5"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white fs-5"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white fs-5"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white fs-5"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
            </div>
            <div className="d-flex justify-content-center gap-3 small text-white-50">
              <a
                href="/privacy"
                className="text-white-50 text-decoration-none small"
              >
                Privacy Policy
              </a>
              <a
                href="/terms"
                className="text-white-50 text-decoration-none small"
              >
                Terms of Service
              </a>
              <a
                href="/faq"
                className="text-white-50 text-decoration-none small"
              >
                FAQ
              </a>
            </div>
            <small className="d-block mt-3 text-white-50">
              &copy; 2025 FamilyHub. All rights reserved.
            </small>
          </motion.div>
        </Container>
      </footer>
    </div>
  );
};

export default ContactPage;
