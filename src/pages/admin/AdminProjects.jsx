
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../../components/AdminSidebar";
import { projects } from "../../data/projects";
import {
  Eye,
  Pencil,
  Copy,
  Trash2,
  X,
} from "lucide-react";

export default function AdminProjects() {
  const navigate = useNavigate();

  // Project list
  const [projectList, setProjectList] = useState(projects);

  // Show / hide form
  const [showForm, setShowForm] = useState(false);

  // Track editing project
  const [editingProject, setEditingProject] = useState(null);

  // Form data
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    client: "",
    location: "",
    year: "",
    status: "Draft",
    featured: false,
    description: "",
    image: "",
  });

  // =========================
  // RESET FORM
  // =========================

  const resetForm = () => {
    setFormData({
      name: "",
      category: "",
      client: "",
      location: "",
      year: "",
      status: "Draft",
      featured: false,
      description: "",
      image: "",
    });

    setEditingProject(null);
  };

  // =========================
  // HANDLE INPUT CHANGES
  // =========================

  const handleChange = (e) => {
    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  // =========================
  // GET NEXT PROJECT ID
  // =========================

  const getNextProjectId = () => {
    const highestNumber = projectList.reduce(
      (max, project) => {
        const number = parseInt(
          String(project.id).replace("PRJ", ""),
          10
        );

        return !isNaN(number) && number > max
          ? number
          : max;
      },
      0
    );

    return `PRJ${String(
      highestNumber + 1
    ).padStart(3, "0")}`;
  };

  // =========================
  // OPEN ADD FORM
  // =========================

  const handleAddProject = () => {
    resetForm();
    setShowForm(true);
  };

  // =========================
  // OPEN EDIT FORM
  // =========================

  const handleEdit = (project) => {
    setEditingProject(project);

    setFormData({
      name: project.name || "",
      category: project.category || "",
      client: project.client || "",
      location: project.location || "",
      year: project.year || "",
      status: project.status || "Draft",
      featured: project.featured || false,
      description:
        project.longDescription ||
        project.shortDescription ||
        "",
      image: project.image || "",
    });

    setShowForm(true);
  };

  // =========================
  // ADD / UPDATE PROJECT
  // =========================

  const handleSubmit = (e) => {
    e.preventDefault();

    // =========================
    // UPDATE EXISTING PROJECT
    // =========================

    if (editingProject) {
      setProjectList((prev) =>
        prev.map((project) =>
          project.id === editingProject.id
            ? {
                ...project,

                name: formData.name,
                category: formData.category,
                client: formData.client,
                location: formData.location,
                year: Number(formData.year),
                status: formData.status,
                featured: formData.featured,

                shortDescription:
                  formData.description,

                longDescription:
                  formData.description,

                image:
                  formData.image ||
                  project.image,
              }
            : project
        )
      );
    }

    // =========================
    // ADD NEW PROJECT
    // =========================

    else {
      const newProject = {
        id: getNextProjectId(),

        name: formData.name,
        category: formData.category,
        client: formData.client,
        location: formData.location,
        year: Number(formData.year),
        status: formData.status,
        featured: formData.featured,

        shortDescription:
          formData.description,

        longDescription:
          formData.description,

        image:
          formData.image ||
          "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      };

      setProjectList((prev) => [
        ...prev,
        newProject,
      ]);
    }

    resetForm();
    setShowForm(false);
  };

  // =========================
  // DELETE PROJECT
  // =========================

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (confirmDelete) {
      setProjectList((prev) =>
        prev.filter(
          (project) => project.id !== id
        )
      );
    }
  };

  // =========================
  // DUPLICATE PROJECT
  // =========================

  const handleDuplicate = (project) => {
    const duplicateProject = {
      ...project,

      id: getNextProjectId(),

      name: `${project.name} Copy`,
    };

    setProjectList((prev) => [
      ...prev,
      duplicateProject,
    ]);
  };

  // =========================
  // CHANGE STATUS
  // =========================

  const handleStatusChange = (
    id,
    newStatus
  ) => {
    setProjectList((prev) =>
      prev.map((project) =>
        project.id === id
          ? {
              ...project,
              status: newStatus,
            }
          : project
      )
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* ========================= */}
      {/* SIDEBAR */}
      {/* ========================= */}

      <AdminSidebar />

      {/* ========================= */}
      {/* MAIN CONTENT */}
      {/* ========================= */}

      <main className="ml-0 min-h-screen px-4 pb-8 pt-20 sm:px-6 md:ml-64 md:px-8 md:pt-8">

        {/* ========================= */}
        {/* HEADER */}
        {/* ========================= */}

        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Projects
            </h1>

            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Manage all your projects.
            </p>
          </div>

          {/* Add Project */}
          <button
            type="button"
            onClick={handleAddProject}
            className="w-full cursor-pointer rounded-lg bg-blue-600 px-5 py-3 text-center font-medium text-white transition hover:bg-blue-700 sm:w-auto"
          >
            + Add Project
          </button>

        </div>

        {/* ========================= */}
        {/* PROJECT TABLE */}
        {/* ========================= */}

        <div className="w-full overflow-x-auto rounded-xl bg-white shadow">

          <table className="w-full min-w-[1200px]">

            {/* TABLE HEADER */}

            <thead className="bg-slate-900 text-left text-sm text-white">

              <tr>

                <th className="px-5 py-4">
                  Image
                </th>

                <th className="px-5 py-4">
                  Project ID
                </th>

                <th className="px-5 py-4">
                  Project Name
                </th>

                <th className="px-5 py-4">
                  Category
                </th>

                <th className="px-5 py-4">
                  Client
                </th>

                <th className="px-5 py-4">
                  Location
                </th>

                <th className="px-5 py-4">
                  Year
                </th>

                <th className="px-5 py-4">
                  Status
                </th>

                <th className="px-5 py-4">
                  Featured
                </th>

                <th className="px-5 py-4">
                  Actions
                </th>

              </tr>

            </thead>

            {/* TABLE BODY */}

            <tbody>

              {projectList.map((project) => (

                <tr
                  key={project.id}
                  className="border-b border-gray-200 hover:bg-gray-50"
                >

                  {/* IMAGE */}

                  <td className="px-5 py-4">

                    <img
                      src={project.image}
                      alt={project.name}
                      className="h-12 w-16 rounded-lg object-cover"
                    />

                  </td>

                  {/* PROJECT ID */}

                  <td className="px-5 py-4 font-medium text-gray-700">
                    {project.id}
                  </td>

                  {/* PROJECT NAME */}

                  <td className="px-5 py-4 font-semibold text-gray-900">
                    {project.name}
                  </td>

                  {/* CATEGORY */}

                  <td className="px-5 py-4 text-gray-600">
                    {project.category}
                  </td>

                  {/* CLIENT */}

                  <td className="px-5 py-4 text-gray-600">
                    {project.client || "—"}
                  </td>

                  {/* LOCATION */}

                  <td className="px-5 py-4 text-gray-600">
                    {project.location}
                  </td>

                  {/* YEAR */}

                  <td className="px-5 py-4 text-gray-600">
                    {project.year}
                  </td>

                  {/* STATUS */}

                  <td className="px-5 py-4">

                    <select
                      value={project.status}
                      onChange={(e) =>
                        handleStatusChange(
                          project.id,
                          e.target.value
                        )
                      }
                      className={`cursor-pointer rounded-lg border px-3 py-2 text-sm font-medium outline-none ${
                        project.status === "Published"
                          ? "border-green-200 bg-green-100 text-green-700"
                          : project.status === "Draft"
                          ? "border-yellow-200 bg-yellow-100 text-yellow-700"
                          : "border-gray-200 bg-gray-100 text-gray-700"
                      }`}
                    >

                      <option value="Published">
                        Published
                      </option>

                      <option value="Draft">
                        Draft
                      </option>

                      <option value="Archived">
                        Archived
                      </option>

                    </select>

                  </td>

                  {/* FEATURED */}

                  <td className="px-5 py-4">

                    {project.featured ? (
                      <span className="font-medium text-green-600">
                        Yes
                      </span>
                    ) : (
                      <span className="text-gray-400">
                        No
                      </span>
                    )}

                  </td>

                  {/* ACTIONS */}

                  <td className="px-5 py-4">

                    <div className="flex gap-2">

                      {/* ========================= */}
                      {/* VIEW */}
                      {/* ========================= */}

                      <button
                        type="button"
                        title="View Project"
                        onClick={() =>
                          navigate(
                            `/projects/${project.id}`
                          )
                        }
                        className="cursor-pointer rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                      >
                        <Eye size={18} />
                      </button>

                      {/* ========================= */}
                      {/* EDIT */}
                      {/* ========================= */}

                      <button
                        type="button"
                        title="Edit"
                        onClick={() =>
                          handleEdit(project)
                        }
                        className="cursor-pointer rounded-lg p-2 text-green-600 transition hover:bg-green-50"
                      >
                        <Pencil size={18} />
                      </button>

                      {/* ========================= */}
                      {/* DUPLICATE */}
                      {/* ========================= */}

                      <button
                        type="button"
                        title="Duplicate"
                        onClick={() =>
                          handleDuplicate(project)
                        }
                        className="cursor-pointer rounded-lg p-2 text-purple-600 transition hover:bg-purple-50"
                      >
                        <Copy size={18} />
                      </button>

                      {/* ========================= */}
                      {/* DELETE */}
                      {/* ========================= */}

                      <button
                        type="button"
                        title="Delete"
                        onClick={() =>
                          handleDelete(project.id)
                        }
                        className="cursor-pointer rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </main>

      {/* ================================================= */}
      {/* ADD / EDIT PROJECT MODAL */}
      {/* ================================================= */}

      {showForm && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4">

          <div className="max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-2xl">

            {/* ========================= */}
            {/* MODAL HEADER */}
            {/* ========================= */}

            <div className="sticky top-0 z-10 flex items-start justify-between border-b bg-white px-4 py-4 sm:px-6 sm:py-5">

              <div className="pr-4">

                <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
                  {editingProject
                    ? "Edit Project"
                    : "Add New Project"}
                </h2>

                <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                  {editingProject
                    ? "Update the project details below."
                    : "Enter the project details below."}
                </p>

              </div>

              {/* CLOSE */}

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
                className="shrink-0 cursor-pointer rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800"
              >
                <X size={22} />
              </button>

            </div>

            {/* ========================= */}
            {/* FORM */}
            {/* ========================= */}

            <form
              onSubmit={handleSubmit}
              className="space-y-4 p-4 sm:space-y-5 sm:p-6"
            >

              {/* PROJECT NAME */}

              <div>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Project Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter project name"
                  required
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:px-4 sm:py-3"
                />

              </div>

              {/* CATEGORY + CLIENT */}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

                {/* CATEGORY */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Category
                  </label>

                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    required
                    className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 sm:px-4 sm:py-3"
                  >

                    <option value="">
                      Select Category
                    </option>

                    <option value="Residential">
                      Residential
                    </option>

                    <option value="Commercial">
                      Commercial
                    </option>

                    <option value="Industrial">
                      Industrial
                    </option>

                    <option value="Apartment">
                      Apartment
                    </option>

                  </select>

                </div>

                {/* CLIENT */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Client
                  </label>

                  <input
                    type="text"
                    name="client"
                    value={formData.client}
                    onChange={handleChange}
                    placeholder="Enter client name"
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 sm:px-4 sm:py-3"
                  />

                </div>

              </div>

              {/* LOCATION + YEAR */}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

                {/* LOCATION */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Location
                  </label>

                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Enter location"
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 sm:px-4 sm:py-3"
                  />

                </div>

                {/* YEAR */}

                <div>

                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Completion Year
                  </label>

                  <input
                    type="number"
                    name="year"
                    value={formData.year}
                    onChange={handleChange}
                    placeholder="2026"
                    min="1900"
                    max="2100"
                    required
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 sm:px-4 sm:py-3"
                  />

                </div>

              </div>

              {/* STATUS */}

              <div>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Status
                </label>

                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 sm:px-4 sm:py-3"
                >

                  <option value="Published">
                    Published
                  </option>

                  <option value="Draft">
                    Draft
                  </option>

                  <option value="Archived">
                    Archived
                  </option>

                </select>

              </div>

              {/* FEATURED */}

              <div className="flex items-center gap-3">

                <input
                  type="checkbox"
                  id="featured"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleChange}
                  className="h-4 w-4 cursor-pointer"
                />

                <label
                  htmlFor="featured"
                  className="cursor-pointer text-sm font-medium text-gray-700"
                >
                  Featured Project
                </label>

              </div>

              {/* DESCRIPTION */}

              <div>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Enter project description"
                  required
                  className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 sm:px-4 sm:py-3"
                />

              </div>

              {/* IMAGE URL */}

              <div>

                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Project Image URL
                </label>

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/project-image.jpg"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 sm:px-4 sm:py-3"
                />

                <p className="mt-1 text-xs text-gray-500">
                  Leave empty to keep the existing image.
                </p>

              </div>

              {/* ========================= */}
              {/* FORM BUTTONS */}
              {/* ========================= */}

              <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">

                {/* CANCEL */}

                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    resetForm();
                  }}
                  className="w-full cursor-pointer rounded-lg border border-gray-300 px-5 py-3 font-medium text-gray-700 transition hover:bg-gray-100 sm:w-auto"
                >
                  Cancel
                </button>

                {/* ADD / UPDATE */}

                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700 sm:w-auto"
                >
                  {editingProject
                    ? "Update Project"
                    : "Add Project"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}
