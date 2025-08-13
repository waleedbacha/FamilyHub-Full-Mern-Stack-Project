// PrivacyPolicyPage.js
import React, { useState } from "react";
import { Container, Row, Col, Card, Accordion } from "react-bootstrap";
import "../App.css";

const PrivacyPolicyPage = () => {
  const [activeKey, setActiveKey] = useState(null); // Control which accordion is open

  const toggleAccordion = (eventKey) => {
    setActiveKey(activeKey === eventKey ? null : eventKey);
  };

  return (
    <div
      style={{
        fontFamily: "Times New Roman, Times, serif",
        backgroundColor: "#f8f9fa",
        color: "#495057",
        minHeight: "100vh",
        padding: "2rem 0",
      }}
    >
      {/* Header - No Background Image */}
      <Container className="my-4">
        <h1
          style={{
            color: "#274c77",
            fontWeight: "bold",
            textAlign: "center", // Left-aligned
            fontSize: "2.5rem",
          }}
        >
          TERMS AND CONDITIONS
        </h1>
        <p
          style={{
            color: "#6c7577",
            fontSize: "1.1rem",
            textAlign: "center",
            marginTop: "0.5rem",
          }}
        >
          Please review our policies governing your use of FamilyHub.
        </p>
      </Container>

      {/* Main Content */}
      <Container className="my-5 mt-5">
        <Row className="g-5 mt-5">
          {/* Sidebar Navigation */}
          <Col lg={3}>
            <Card
              className="shadow-sm sticky-top"
              style={{
                top: "20px",
                borderRadius: "12px",
                border: "none",
              }}
            >
              <Card.Body>
                <h5
                  style={{
                    color: "#274c77",
                    fontWeight: "bold",
                    fontSize: "1.2rem",
                  }}
                >
                  Table of Contents
                </h5>
                <ul className="list-unstyled mt-3">
                  <li className="mb-2">
                    <a
                      href="#privacy"
                      onClick={() => toggleAccordion("0")}
                      className="text-decoration-none text-dark"
                    >
                      Privacy Policy
                    </a>
                  </li>
                  <li className="mb-2">
                    <a
                      href="#terms"
                      onClick={() => toggleAccordion("1")}
                      className="text-decoration-none text-dark"
                    >
                      Terms of Service
                    </a>
                  </li>
                  <li className="mb-2">
                    <a
                      href="#conditions"
                      onClick={() => toggleAccordion("2")}
                      className="text-decoration-none text-dark"
                    >
                      Conditions of Use
                    </a>
                  </li>
                  <li className="mb-2">
                    <a
                      href="#ip"
                      onClick={() => toggleAccordion("3")}
                      className="text-decoration-none text-dark"
                    >
                      Intellectual Property
                    </a>
                  </li>
                  <li className="mb-2">
                    <a
                      href="#data"
                      onClick={() => toggleAccordion("4")}
                      className="text-decoration-none text-dark"
                    >
                      Data Collection
                    </a>
                  </li>
                  <li className="mb-2">
                    <a
                      href="#user-responsibility"
                      onClick={() => toggleAccordion("5")}
                      className="text-decoration-none text-dark"
                    >
                      User Responsibilities
                    </a>
                  </li>
                  <li className="mb-2">
                    <a
                      href="#admin-rights"
                      onClick={() => toggleAccordion("6")}
                      className="text-decoration-none text-dark"
                    >
                      Admin Rights & Moderation
                    </a>
                  </li>
                </ul>
              </Card.Body>
            </Card>
          </Col>

          {/* Main Policy Content */}
          <Col lg={9}>
            <Accordion activeKey={activeKey} onSelect={toggleAccordion}>
              {/* Privacy Policy */}
              <Card className="mb-4 border-0 shadow-sm">
                <Accordion.Header eventKey="0" id="privacy">
                  <h2
                    style={{
                      color: "#274c77",
                      fontWeight: "bold",
                      fontSize: "1.6rem",
                    }}
                  >
                    🛡️ Privacy Policy
                  </h2>
                </Accordion.Header>
                <Accordion.Body>
                  <p>
                    At <strong>FamilyHub</strong>, we respect your privacy and
                    are committed to protecting your personal information.
                  </p>
                  <p>
                    We collect data such as your name, email, contact number,
                    address, and donation/funding history solely to:
                  </p>
                  <ul>
                    <li>Process donations and scholarship applications</li>
                    <li>Verify identity and prevent fraud</li>
                    <li>Improve user experience and platform features</li>
                    <li>Communicate updates, confirmations, and support</li>
                  </ul>
                  <p>
                    Your data is never sold or shared with third parties for
                    marketing. We use industry-standard encryption and secure
                    servers to protect your information.
                  </p>
                  <p>
                    You may request to view, edit, or delete your data at any
                    time by contacting our support team.
                  </p>
                </Accordion.Body>
              </Card>

              {/* Terms of Service */}
              <Card className="mb-4 border-0 shadow-sm">
                <Accordion.Header eventKey="1" id="terms">
                  <h2
                    style={{
                      color: "#274c77",
                      fontWeight: "bold",
                      fontSize: "1.6rem",
                    }}
                  >
                    📜 Terms of Service
                  </h2>
                </Accordion.Header>
                <Accordion.Body>
                  <p>
                    By using FamilyHub, you agree to these Terms of Service.
                    These terms govern your access to and use of our website,
                    services, and community features.
                  </p>
                  <p>
                    You must be at least 13 years old to register. By creating
                    an account, you confirm that all information provided is
                    accurate and that you will use the platform responsibly.
                  </p>
                </Accordion.Body>
              </Card>

              {/* Conditions of Use */}
              <Card className="mb-4 border-0 shadow-sm">
                <Accordion.Header eventKey="2" id="conditions">
                  <h2
                    style={{
                      color: "#274c77",
                      fontWeight: "bold",
                      fontSize: "1.6rem",
                    }}
                  >
                    📌 Conditions of Use
                  </h2>
                </Accordion.Header>
                <Accordion.Body>
                  <p>As a user of FamilyHub, you agree to:</p>
                  <ul>
                    <li>Use your real identity when registering</li>
                    <li>
                      Not engage in fraudulent, abusive, or illegal activities
                    </li>
                    <li>Respect other users and their stories</li>
                    <li>
                      Provide truthful information in donation or scholarship
                      requests
                    </li>
                    <li>
                      Not attempt to bypass security or access unauthorized
                      areas (e.g., admin panels)
                    </li>
                  </ul>
                  <p>
                    Violation of these conditions may result in account
                    suspension or termination.
                  </p>
                </Accordion.Body>
              </Card>

              {/* Intellectual Property */}
              <Card className="mb-4 border-0 shadow-sm">
                <Accordion.Header eventKey="3" id="ip">
                  <h2
                    style={{
                      color: "#274c77",
                      fontWeight: "bold",
                      fontSize: "1.6rem",
                    }}
                  >
                    © Intellectual Property
                  </h2>
                </Accordion.Header>
                <Accordion.Body>
                  <p>
                    All content on FamilyHub — including logos, text, images, UI
                    design, and code — is the property of FamilyHub and
                    protected by copyright laws.
                  </p>
                  <p>
                    Users retain ownership of their personal stories, family
                    history entries, and uploaded images. By posting content,
                    you grant FamilyHub a non-exclusive, royalty-free license to
                    display, archive, and promote your contributions within the
                    platform.
                  </p>
                  <p>
                    Admins may edit or remove content that violates community
                    guidelines or contains misinformation.
                  </p>
                </Accordion.Body>
              </Card>

              {/* Data Collection */}
              <Card className="mb-4 border-0 shadow-sm">
                <Accordion.Header eventKey="4" id="data">
                  <h2
                    style={{
                      color: "#274c77",
                      fontWeight: "bold",
                      fontSize: "1.6rem",
                    }}
                  >
                    📊 Data Collection & Use
                  </h2>
                </Accordion.Header>
                <Accordion.Body>
                  <p>
                    We collect the following data to ensure smooth operation:
                  </p>
                  <ul>
                    <li>
                      <strong>Personal Data:</strong> Name, email, phone,
                      address
                    </li>
                    <li>
                      <strong>Financial Data:</strong> Donation amounts, payment
                      confirmation (no card data stored)
                    </li>
                    <li>
                      <strong>Activity Data:</strong> Pages visited, features
                      used, application history
                    </li>
                    <li>
                      <strong>Content:</strong> Scholarship applications, family
                      history entries, uploaded images
                    </li>
                  </ul>
                  <p>
                    This data is used to personalize your experience, verify
                    eligibility, and ensure transparency in fund allocation.
                  </p>
                </Accordion.Body>
              </Card>

              {/* User Responsibilities */}
              <Card className="mb-4 border-0 shadow-sm">
                <Accordion.Header eventKey="5" id="user-responsibility">
                  <h2
                    style={{
                      color: "#274c77",
                      fontWeight: "bold",
                      fontSize: "1.6rem",
                    }}
                  >
                    🧑‍💼 User Responsibilities
                  </h2>
                </Accordion.Header>
                <Accordion.Body>
                  <p>As a user, you are responsible for:</p>
                  <ul>
                    <li>Keeping your login credentials secure</li>
                    <li>Updating your profile with accurate information</li>
                    <li>Reporting any suspicious activity</li>
                    <li>
                      Using the donation and scholarship features honestly
                    </li>
                    <li>Not misrepresenting your need or status</li>
                  </ul>
                  <p>
                    False claims may result in permanent ban and legal action.
                  </p>
                </Accordion.Body>
              </Card>

              {/* Admin Rights */}
              <Card className="mb-4 border-0 shadow-sm">
                <Accordion.Header eventKey="6" id="admin-rights">
                  <h2
                    style={{
                      color: "#274c77",
                      fontWeight: "bold",
                      fontSize: "1.6rem",
                    }}
                  >
                    👑 Admin Rights & Moderation
                  </h2>
                </Accordion.Header>
                <Accordion.Body>
                  <p>Admins have the authority to:</p>
                  <ul>
                    <li>
                      View, edit, approve, or reject scholarship and donation
                      requests
                    </li>
                    <li>
                      Manage user accounts (suspend, warn, or delete if
                      violating terms)
                    </li>
                    <li>Add, update, or remove products in the Family Store</li>
                    <li>
                      Publish, edit, or archive Success Stories and Family
                      History entries
                    </li>
                    <li>Ensure platform integrity and community safety</li>
                  </ul>
                  <p>
                    All admin actions are logged for transparency. Decisions are
                    made in the best interest of the community.
                  </p>
                </Accordion.Body>
              </Card>
            </Accordion>

            {/* Final Note */}
            <div
              className="text-center mt-5 p-4 bg-light rounded"
              style={{ borderRadius: "12px" }}
            >
              <p className="mb-1">
                <strong>Last Updated:</strong> June 2025
              </p>
              <p className="text-muted">
                We may update these policies to reflect changes in our services.
                Continued use constitutes acceptance.
              </p>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Footer */}
      <footer
        className="text-center py-4 text-white"
        style={{
          backgroundColor: "#274c77",
          marginTop: "4rem",
        }}
      >
        <Container>
          <h5>FamilyHub</h5>
          <p>Preserving Legacy. Empowering Futures.</p>
          <small>&copy; 2025 FamilyHub. All rights reserved.</small>
        </Container>
      </footer>
    </div>
  );
};

export default PrivacyPolicyPage;
