
import { useState } from "react";

export default function Contact({ addMessage }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [successMessage, setSuccessMessage] =
    useState("");

  // ==========================================
  // Handle Input Change
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSuccessMessage("");
  };

  // ==========================================
  // Handle Form Submit
  // ==========================================

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate fields
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.message.trim()
    ) {
      return;
    }

    // Send message to App.jsx
    addMessage(formData);

    // Show success message
    setSuccessMessage(
      "Message sent successfully!"
    );

    // Clear form
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <section className="bg-gray-50 px-4 py-12 sm:px-6 sm:py-16">

      <div className="mx-auto max-w-3xl">

        {/* ==========================================
            Heading
        ========================================== */}

        <h1 className="mb-3 text-center text-3xl font-bold text-gray-900 sm:text-4xl">
          Contact Us
        </h1>

        <p className="mb-10 text-center text-gray-600">
          Have a question? Send us a message.
        </p>

        {/* ==========================================
            Success Message
        ========================================== */}

        {successMessage && (
          <div className="mb-6 rounded-lg bg-green-50 px-4 py-3 text-center font-medium text-green-700">
            {successMessage}
          </div>
        )}

        {/* ==========================================
            Contact Form
        ========================================== */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl bg-white p-6 shadow sm:p-8"
        >

          {/* Name */}
          <div>
            <label className="mb-2 block font-medium text-gray-900">
              Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block font-medium text-gray-900">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block font-medium text-gray-900">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              required
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Message */}
          <div>
            <label className="mb-2 block font-medium text-gray-900">
              Message
            </label>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              placeholder="Enter your message"
              required
              className="w-full resize-none rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Send Message
          </button>

        </form>
      </div>
    </section>
  );
}
