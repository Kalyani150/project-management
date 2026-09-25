
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Public Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import ProjectDetails from "./pages/ProjectDetails";
import Contact from "./pages/Contact";
import Login from "./pages/Login";

// Admin Pages
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProjects from "./pages/admin/AdminProjects";
import AdminContact from "./pages/admin/AdminContact";

// =====================================================
// Public Layout
// Navbar + Page Content + Footer
// =====================================================

function PublicLayout() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Page Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

// =====================================================
// App
// =====================================================

export default function App() {
  // ===================================================
  // Contact Messages
  // Load messages from localStorage
  // ===================================================

  const [messages, setMessages] = useState(() => {
    try {
      const savedMessages =
        localStorage.getItem("contactMessages");

      return savedMessages
        ? JSON.parse(savedMessages)
        : [];
    } catch (error) {
      console.error(
        "Error loading contact messages:",
        error
      );

      return [];
    }
  });

  // ===================================================
  // Save messages to localStorage
  // ===================================================

  useEffect(() => {
    localStorage.setItem(
      "contactMessages",
      JSON.stringify(messages)
    );
  }, [messages]);

  // ===================================================
  // Add Contact Message
  // ===================================================

  const addMessage = (formData) => {
    const newMessage = {
      id: Date.now(),

      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),

      subject: "Contact Inquiry",

      date: new Date().toLocaleDateString(),

      status: "New",
    };

    setMessages((prevMessages) => [
      ...prevMessages,
      newMessage,
    ]);
  };

  // ===================================================
  // Update Message Status
  // ===================================================

  const updateMessageStatus = (id, newStatus) => {
    setMessages((prevMessages) =>
      prevMessages.map((message) =>
        message.id === id
          ? {
              ...message,
              status: newStatus,
            }
          : message
      )
    );
  };

  // ===================================================
  // Delete Message
  // ===================================================

  const deleteMessage = (id) => {
    setMessages((prevMessages) =>
      prevMessages.filter(
        (message) => message.id !== id
      )
    );
  };

  // ===================================================
  // Routes
  // ===================================================

  return (
    <BrowserRouter>
      <Routes>

        {/* =========================================
            PUBLIC WEBSITE
            Navbar + Footer
        ========================================= */}

        <Route element={<PublicLayout />}>

          {/* Home */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* About */}
          <Route
            path="/about"
            element={<About />}
          />

          {/* Projects */}
          <Route
            path="/projects"
            element={<Projects />}
          />

          {/* Project Details */}
          <Route
            path="/projects/:id"
            element={<ProjectDetails />}
          />

          {/* Contact */}
          <Route
            path="/contact"
            element={
              <Contact
                addMessage={addMessage}
              />
            }
          />

          {/* Login */}
          <Route
            path="/login"
            element={<Login />}
          />

        </Route>

        {/* =========================================
            ADMIN LOGIN
            No Navbar / Footer
        ========================================= */}

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        {/* =========================================
            ADMIN DASHBOARD
            No Navbar / Footer
        ========================================= */}

        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

        {/* =========================================
            ADMIN PROJECTS
            No Navbar / Footer
        ========================================= */}

        <Route
          path="/admin/projects"
          element={<AdminProjects />}
        />

        {/* =========================================
            ADMIN CONTACT
            No Navbar / Footer
        ========================================= */}

        <Route
          path="/admin/contact"
          element={
            <AdminContact
              messages={messages}
              updateMessageStatus={
                updateMessageStatus
              }
              deleteMessage={deleteMessage}
            />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

