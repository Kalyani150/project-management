
import { useState } from "react";
import AdminSidebar from "../../components/AdminSidebar";

export default function AdminContact({
  messages = [],
  updateMessageStatus,
  deleteMessage: removeMessage,
}) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedMessage, setSelectedMessage] =
    useState(null);

  // ==========================================
  // Search + Status Filter
  // ==========================================

  const filteredMessages = messages.filter(
    (message) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        (message.name || "")
          .toLowerCase()
          .includes(searchText) ||
        (message.email || "")
          .toLowerCase()
          .includes(searchText) ||
        (message.phone || "")
          .toLowerCase()
          .includes(searchText) ||
        (message.subject || "")
          .toLowerCase()
          .includes(searchText) ||
        (message.message || "")
          .toLowerCase()
          .includes(searchText);

      const matchesStatus =
        statusFilter === "All" ||
        message.status === statusFilter;

      return (
        matchesSearch && matchesStatus
      );
    }
  );

  // ==========================================
  // Update Status
  // ==========================================

  const updateStatus = (id, newStatus) => {
    if (updateMessageStatus) {
      updateMessageStatus(id, newStatus);
    }

    if (selectedMessage?.id === id) {
      setSelectedMessage((prev) => ({
        ...prev,
        status: newStatus,
      }));
    }
  };

  // ==========================================
  // Delete Message
  // ==========================================

  const deleteMessage = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this message?"
    );

    if (!confirmed) {
      return;
    }

    if (removeMessage) {
      removeMessage(id);
    }

    setSelectedMessage(null);
  };

  // ==========================================
  // Statistics
  // ==========================================

  const newMessages = messages.filter(
    (message) => message.status === "New"
  ).length;

  const readMessages = messages.filter(
    (message) => message.status === "Read"
  ).length;

  const repliedMessages = messages.filter(
    (message) => message.status === "Replied"
  ).length;

  return (
    <div className="min-h-screen bg-gray-100">

      {/* ========================================
          Admin Sidebar
      ======================================== */}

      <AdminSidebar />

      {/* ========================================
          Main Content
      ======================================== */}

      <main className="ml-0 min-h-screen px-4 pb-10 pt-20 sm:px-6 md:ml-64 md:px-8 md:pt-8">

        {/* Header */}

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Contact Messages
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage and respond to messages received from website visitors.
            </p>
          </div>

          <div className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            Total Messages: {messages.length}
          </div>

        </div>

        {/* ========================================
            Statistics
        ======================================== */}

        <div className="mt-6 grid grid-cols-1 gap-4 min-[350px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

          {/* Total */}
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Total Messages
            </p>

            <h2 className="mt-2 text-2xl font-bold text-gray-900">
              {messages.length}
            </h2>
          </div>

          {/* New */}
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              New Messages
            </p>

            <h2 className="mt-2 text-2xl font-bold text-blue-600">
              {newMessages}
            </h2>
          </div>

          {/* Read */}
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Read Messages
            </p>

            <h2 className="mt-2 text-2xl font-bold text-yellow-600">
              {readMessages}
            </h2>
          </div>

          {/* Replied */}
          <div className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">
              Replied
            </p>

            <h2 className="mt-2 text-2xl font-bold text-green-600">
              {repliedMessages}
            </h2>
          </div>

        </div>

        {/* ========================================
            Search + Filter
        ======================================== */}

        <div className="mt-6 rounded-xl bg-white p-4 shadow-sm sm:p-6">

          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            {/* Search */}

            <div className="w-full lg:max-w-md">

              <input
                type="text"
                placeholder="Search by name, email or subject..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />

            </div>

            {/* Status */}

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">

              <label className="text-sm font-medium text-gray-600">
                Status:
              </label>

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value)
                }
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">
                  All
                </option>

                <option value="New">
                  New
                </option>

                <option value="Read">
                  Read
                </option>

                <option value="Replied">
                  Replied
                </option>

                <option value="Closed">
                  Closed
                </option>
              </select>

            </div>

          </div>

        </div>

        {/* ========================================
            Messages
        ======================================== */}

        <div className="mt-6 overflow-hidden rounded-xl bg-white shadow-sm">

          <div className="border-b border-gray-200 p-5">

            <h2 className="text-lg font-semibold text-gray-900">
              Recent Contact Messages
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              View and manage messages submitted through the contact form.
            </p>

          </div>

          {/* ========================================
              Desktop Table
          ======================================== */}

          <div className="hidden overflow-x-auto md:block">

            <table className="w-full text-left">

              <thead className="bg-gray-50 text-sm text-gray-600">

                <tr>
                  <th className="px-5 py-4 font-semibold">
                    Visitor
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Subject
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Phone
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Date
                  </th>

                  <th className="px-5 py-4 font-semibold">
                    Status
                  </th>

                  <th className="px-5 py-4 text-right font-semibold">
                    Actions
                  </th>
                </tr>

              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredMessages.length > 0 ? (
                  filteredMessages.map((message) => (

                    <tr
                      key={message.id}
                      className="transition hover:bg-gray-50"
                    >

                      {/* Visitor */}

                      <td className="px-5 py-4">

                        <p className="font-medium text-gray-900">
                          {message.name}
                        </p>

                        <p className="text-sm text-gray-500">
                          {message.email}
                        </p>

                      </td>

                      {/* Subject */}

                      <td className="px-5 py-4">

                        <p className="font-medium text-gray-800">
                          {message.subject ||
                            "Contact Inquiry"}
                        </p>

                        <p className="mt-1 max-w-xs truncate text-sm text-gray-500">
                          {message.message}
                        </p>

                      </td>

                      {/* Phone */}

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {message.phone}
                      </td>

                      {/* Date */}

                      <td className="px-5 py-4 text-sm text-gray-600">
                        {message.date}
                      </td>

                      {/* Status */}

                      <td className="px-5 py-4">

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            message.status === "New"
                              ? "bg-blue-100 text-blue-700"
                              : message.status ===
                                "Read"
                              ? "bg-yellow-100 text-yellow-700"
                              : message.status ===
                                "Replied"
                              ? "bg-green-100 text-green-700"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {message.status || "New"}
                        </span>

                      </td>

                      {/* Actions */}

                      <td className="px-5 py-4">

                        <div className="flex justify-end gap-2">

                          <button
                            onClick={() =>
                              setSelectedMessage(
                                message
                              )
                            }
                            className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100"
                          >
                            View
                          </button>

                          <button
                            onClick={() =>
                              updateStatus(
                                message.id,
                                "Replied"
                              )
                            }
                            className="rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-600 hover:bg-green-100"
                          >
                            Reply
                          </button>

                          <button
                            onClick={() =>
                              deleteMessage(
                                message.id
                              )
                            }
                            className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="px-5 py-12 text-center text-gray-500"
                    >
                      No contact messages found.
                    </td>
                  </tr>
                )}

              </tbody>

            </table>

          </div>

          {/* ========================================
              Mobile Cards
          ======================================== */}

          <div className="space-y-4 p-4 md:hidden">

            {filteredMessages.length > 0 ? (
              filteredMessages.map((message) => (

                <div
                  key={message.id}
                  className="rounded-xl border border-gray-200 p-4"
                >

                  <div className="flex items-start justify-between gap-3">

                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {message.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {message.email}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        message.status === "New"
                          ? "bg-blue-100 text-blue-700"
                          : message.status ===
                            "Read"
                          ? "bg-yellow-100 text-yellow-700"
                          : message.status ===
                            "Replied"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {message.status || "New"}
                    </span>

                  </div>

                  <div className="mt-4 space-y-2 text-sm">

                    <p>
                      <span className="font-medium text-gray-700">
                        Subject:
                      </span>{" "}
                      {message.subject ||
                        "Contact Inquiry"}
                    </p>

                    <p>
                      <span className="font-medium text-gray-700">
                        Phone:
                      </span>{" "}
                      {message.phone}
                    </p>

                    <p>
                      <span className="font-medium text-gray-700">
                        Date:
                      </span>{" "}
                      {message.date}
                    </p>

                    <p className="text-gray-500">
                      {message.message}
                    </p>

                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">

                    <button
                      onClick={() =>
                        setSelectedMessage(
                          message
                        )
                      }
                      className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-100"
                    >
                      View
                    </button>

                    <button
                      onClick={() =>
                        updateStatus(
                          message.id,
                          "Replied"
                        )
                      }
                      className="rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-600 hover:bg-green-100"
                    >
                      Reply
                    </button>

                    <button
                      onClick={() =>
                        deleteMessage(
                          message.id
                        )
                      }
                      className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
                    >
                      Delete
                    </button>

                  </div>

                </div>

              ))
            ) : (
              <p className="py-8 text-center text-sm text-gray-500">
                No contact messages found.
              </p>
            )}

          </div>

        </div>

      </main>

      {/* ========================================
          View Message Modal
      ======================================== */}

      {selectedMessage && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">

            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-gray-200 p-5">

              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  Contact Message
                </h2>

                <p className="text-sm text-gray-500">
                  Message details
                </p>
              </div>

              <button
                onClick={() =>
                  setSelectedMessage(null)
                }
                className="rounded-lg px-3 py-2 text-xl text-gray-500 hover:bg-gray-100"
              >
                ✕
              </button>

            </div>

            {/* Modal Content */}

            <div className="space-y-5 p-5">

              {/* User Details */}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <p className="text-xs font-medium uppercase text-gray-400">
                    Name
                  </p>

                  <p className="mt-1 font-medium text-gray-900">
                    {selectedMessage.name}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase text-gray-400">
                    Email
                  </p>

                  <p className="mt-1 font-medium text-gray-900">
                    {selectedMessage.email}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase text-gray-400">
                    Phone
                  </p>

                  <p className="mt-1 text-gray-700">
                    {selectedMessage.phone}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium uppercase text-gray-400">
                    Date
                  </p>

                  <p className="mt-1 text-gray-700">
                    {selectedMessage.date}
                  </p>
                </div>

              </div>

              {/* Subject */}

              <div>
                <p className="text-xs font-medium uppercase text-gray-400">
                  Subject
                </p>

                <p className="mt-1 text-lg font-semibold text-gray-900">
                  {selectedMessage.subject ||
                    "Contact Inquiry"}
                </p>
              </div>

              {/* Message */}

              <div>
                <p className="text-xs font-medium uppercase text-gray-400">
                  Message
                </p>

                <div className="mt-2 rounded-lg bg-gray-50 p-4 leading-7 text-gray-700">
                  {selectedMessage.message}
                </div>
              </div>

              {/* Status */}

              <div>

                <p className="mb-2 text-xs font-medium uppercase text-gray-400">
                  Update Status
                </p>

                <select
                  value={
                    selectedMessage.status ||
                    "New"
                  }
                  onChange={(e) =>
                    updateStatus(
                      selectedMessage.id,
                      e.target.value
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                >

                  <option value="New">
                    New
                  </option>

                  <option value="Read">
                    Read
                  </option>

                  <option value="Replied">
                    Replied
                  </option>

                  <option value="Closed">
                    Closed
                  </option>

                </select>

              </div>

              {/* Buttons */}

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">

                <button
                  onClick={() =>
                    setSelectedMessage(null)
                  }
                  className="rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>

                <a
                  href={`mailto:${selectedMessage.email}`}
                  className="rounded-lg bg-blue-600 px-5 py-3 text-center font-medium text-white hover:bg-blue-700"
                >
                  Send Email
                </a>

              </div>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}
