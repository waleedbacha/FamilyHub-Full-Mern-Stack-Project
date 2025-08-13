import "../../assets/App.css";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  CardTitle,
  CardText,
  Input,
  InputGroup,
  InputGroupText,
  Badge,
} from "reactstrap";
import { BiSearch, BiBookHeart, BiStar } from "react-icons/bi";
import { fetchStories } from "../Slices/storySlice"; // Make sure this exists

const SuccessStoriesPage = () => {
  const dispatch = useDispatch();

  // Get stories from Redux store
  const {
    stories = [],
    loading,
    error,
  } = useSelector((state) => state.successtory);

  const [searchTerm, setSearchTerm] = useState("");

  // Fetch stories when component mounts
  useEffect(() => {
    dispatch(fetchStories());
  }, [dispatch]);

  // Filter stories based on search term
  const filteredStories = stories.filter(
    (story) =>
      story.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      story.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle loading and error states
  if (loading && stories.length === 0) {
    return (
      <div className="text-center py-5">
        <BiBookHeart size={60} color="#274c77" className="mb-3" />
        <h3>Loading success stories...</h3>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-5 text-danger">
        <BiStar size={50} className="mb-3" />
        <h5>Failed to load stories.</h5>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div
      className="success-stories-page py-5 "
      style={{
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
        fontFamily: "'Montserrat', sans-serif",
      }}
    >
      {/* <NavBar /> */}
      {/* Header */}
      <Container className="text-center mb-5 mt-2">
        <BiBookHeart size={60} color="#274c77" className="mb-3" />
        <h1
          className="fw-bold"
          style={{
            color: "#274c77",
            fontFamily: "'Playfair Display', serif",
          }}
        >
          Success Stories
        </h1>
        <p className="lead text-muted">
          Read inspiring journeys of family members who turned dreams into
          reality.
        </p>

        {/* Search Bar */}
        <div className="mt-4" style={{ maxWidth: "600px", margin: "0 auto" }}>
          <InputGroup size="lg">
            <InputGroupText
              style={{
                backgroundColor: "#274c77",
                color: "white",
                borderTopLeftRadius: "12px",
                borderBottomLeftRadius: "12px",
              }}
            >
              <BiSearch />
            </InputGroupText>
            <Input
              type="text"
              placeholder="Search stories by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                borderRadius: "0 12px 12px 0",
                borderColor: "#d0e1e9",
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              }}
            />
          </InputGroup>
        </div>
      </Container>

      {/* Stories Grid */}
      <Container>
        {filteredStories.length === 0 ? (
          <div className="text-center py-5">
            <BiStar size={50} color="#adb5bd" className="mb-3" />
            <h5 className="text-muted">No stories match your search.</h5>
            <p className="text-secondary">Try a different keyword.</p>
          </div>
        ) : (
          <Row xs="1" md="2" lg="3" className="g-4">
            {filteredStories.map((story) => (
              <Col key={story._id || story.id}>
                <Card
                  className="h-100 shadow-sm border-0 story-card"
                  style={{
                    borderRadius: "16px",
                    overflow: "hidden",
                    transition: "transform 0.3s, box-shadow 0.3s",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.transform = "scale(1.03)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.transform = "scale(1)")
                  }
                >
                  {/* Image */}
                  <div style={{ height: "200px", overflow: "hidden" }}>
                    <img
                      src={`http://localhost:3000${story.imageUrl}`}
                      alt={story.title}
                      className="img-fluid w-100"
                      style={{ height: "100%", objectFit: "cover" }}
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/300x200?text=Image+Not+Found";
                      }}
                    />
                  </div>

                  {/* Content */}
                  <CardBody
                    className="d-flex flex-column"
                    style={{ gap: "8px" }}
                  >
                    <CardTitle
                      tag="h5"
                      style={{
                        color: "#274c77",
                        fontSize: "1.2rem",
                        fontWeight: "600",
                      }}
                    >
                      {story.title}
                    </CardTitle>
                    <CardText
                      className="text-muted"
                      style={{
                        fontSize: "0.95rem",
                        lineHeight: "1.5",
                        flex: 1,
                      }}
                    >
                      {story.description}
                    </CardText>
                    <div>
                      <Badge
                        color="warning"
                        style={{
                          fontSize: "0.9rem",
                          padding: "0.5em 0.8em",
                          fontWeight: "600",
                        }}
                      >
                        🎓 {story.scholarshipRewarded || "Scholarship Awarded"}
                      </Badge>
                    </div>
                  </CardBody>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
};

export default SuccessStoriesPage;
