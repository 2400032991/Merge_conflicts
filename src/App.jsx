import React, { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="container">
      <h1>Management Dashboard</h1>

      <button onClick={() => setPage("event")}>Event Management</button>
      <button onClick={() => setPage("course")}>Course Management</button>

      {page === "home" && <Welcome />}
      {page === "event" && <EventManagement />}
      {page === "course" && <CourseManagement />}
    </div>
  );
}

/* ------------------ EVENT MANAGEMENT ------------------ */
function EventManagement() {
  const [event, setEvent] = useState("");
  const [events, setEvents] = useState([]);

  const addEvent = () => {
    if (event.trim()) {
      setEvents([...events, event]);
      setEvent("");
    }
  };

  return (
    <div className="box">
      <h2>Event Management</h2>

      <input
        value={event}
        onChange={(e) => setEvent(e.target.value)}
        placeholder="Enter event name"
      />
      <button onClick={addEvent}>Add</button>

      <ul>
        {events.map((e, i) => (
          <li key={i}>{e}</li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------ COURSE MANAGEMENT ------------------ */
function CourseManagement() {
  const [course, setCourse] = useState("");
  const [courses, setCourses] = useState([]);

  const addCourse = () => {
    if (course.trim()) {
      setCourses([...courses, course]);
      setCourse("");
    }
  };

  return (
    <div className="box">
      <h2>Course Management System</h2>

      <input
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        placeholder="Enter course name"
      />
      <button onClick={addCourse}>Add</button>

      <ul>
        {courses.map((c, i) => (
          <li key={i}>{c}</li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------ WELCOME ------------------ */
function Welcome() {
  return (
    <div className="box">
      <h2>Welcome!</h2>
      <p>Select Event or Course Management.</p>
    </div>
  );
}

export default App;
