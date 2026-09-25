
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminSidebar from "../../components/AdminSidebar";
import { projects as initialProjects } from "../../data/projects";

import {
  FolderKanban,
  CheckCircle2,
  FileEdit,
  Archive,
  Plus,
  ArrowRight,
  Clock3,
  X,
} from "lucide-react";

export default function AdminDashboard() {
  const navigate = useNavigate();

  // Projects state
  const [projectList, setProjectList] = useState(initialProjects);

  // New project modal
  const [showForm, setShowForm] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    title: "",
    status: "Draft",
  });

  const published = projectList.filter(
    (project) => project.status === "Published"
  ).length;

  const drafts = projectList.filter(
    (project) => project.status === "Draft"
  ).length;

  const archived = projectList.filter(
    (project) => project.status === "Archived"
  ).length;

  const stats = [
    {
      title: "Total Projects",
      value: projectList.length,
      icon: FolderKanban,
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      description: "All projects",
    },
    {
      title: "Published",
      value: published,
      icon: CheckCircle2,
      iconBg: "bg-green-100",
      iconColor: "text-green-600",
      description: "Live projects",
    },
    {
      title: "Drafts",
      value: drafts,
      icon: FileEdit,
      iconBg: "bg-yellow-100",
      iconColor: "text-yellow-600",
      description: "Work in progress",
    },
    {
      title: "Archived",
      value: archived,
      icon: Archive,
      iconBg: "bg-gray-100",
      iconColor: "text-gray-600",
      description: "Archived projects",
    },
  ];

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Create project
  const handleCreateProject = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      return;
    }

    const newProject = {
      id: Date.now().toString(),
      title: formData.title.trim(),
      status: formData.status,
    };

    setProjectList((prev) => [newProject, ...prev]);

    // Reset form
    setFormData({
      title: "",
      status: "Draft",
    });

    // Close modal
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="ml-0 min-h-screen px-4 pb-10 pt-20 sm:px-6 md:ml-64 md:px-8 md:pt-8">
        <div className="mx-auto max-w-7xl">

          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600">
                Admin Panel
              </p>

              <h1 className="mt-1 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Dashboard
              </h1>

              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                Welcome back! Here's an overview of your projects.
              </p>
            </div>

            {/* New Project Button */}
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700"
            >
              <Plus size={18} />
              New Project
            </button>
          </div>

          {/* Statistics Cards */}
          <div className="mt-8 grid grid-cols-1 gap-4 min-[350px]:grid-cols-2 lg:grid-cols-4 sm:gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md sm:p-6"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-500">
                        {stat.title}
                      </p>

                      <h2 className="mt-2 text-3xl font-bold text-gray-900">
                        {stat.value}
                      </h2>
                    </div>

                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconBg}`}
                    >
                      <Icon
                        size={22}
                        className={stat.iconColor}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                    <span className="h-2 w-2 rounded-full bg-green-500" />
                    {stat.description}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Main Dashboard Grid */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">

            {/* Recent Projects */}
            <div className="rounded-2xl border border-gray-100 bg-white shadow-sm lg:col-span-2">

              <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Recent Projects
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Your latest project activity
                  </p>
                </div>

                {/* View All */}
                <button
                  type="button"
                  onClick={() => navigate("/admin/projects")}
                  className="flex cursor-pointer items-center gap-1 text-sm font-medium text-blue-600 transition hover:text-blue-700"
                >
                  View All
                  <ArrowRight size={16} />
                </button>
              </div>

              <div className="divide-y divide-gray-100">

                {projectList.slice(0, 5).map((project) => (
                  <div
                    key={project.id}
                    className="flex items-center justify-between gap-4 px-5 py-4 transition hover:bg-gray-50 sm:px-6"
                  >
                    <div className="flex min-w-0 items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50">
                        <FolderKanban
                          size={19}
                          className="text-blue-600"
                        />
                      </div>

                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-gray-900">
                          {project.title}
                        </h3>

                        <p className="mt-1 flex items-center gap-1 text-xs text-gray-500">
                          <Clock3 size={13} />
                          Project
                        </p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${
                        project.status === "Published"
                          ? "bg-green-100 text-green-700"
                          : project.status === "Draft"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                ))}

                {projectList.length === 0 && (
                  <div className="px-6 py-10 text-center">
                    <p className="text-sm text-gray-500">
                      No projects available.
                    </p>
                  </div>
                )}

              </div>
            </div>

            {/* Project Overview */}
            <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

              <h2 className="text-lg font-semibold text-gray-900">
                Project Overview
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Current project distribution
              </p>

              {/* Progress */}
              <div className="mt-6">

                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-gray-600">
                    Published
                  </span>

                  <span className="font-medium text-gray-900">
                    {projectList.length
                      ? Math.round(
                          (published / projectList.length) * 100
                        )
                      : 0}
                    %
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-green-500 transition-all"
                    style={{
                      width: `${
                        projectList.length
                          ? (published / projectList.length) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>

              </div>

              {/* Status List */}
              <div className="mt-6 space-y-4">

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full bg-green-500" />

                    <span className="text-sm text-gray-600">
                      Published
                    </span>
                  </div>

                  <span className="font-semibold text-gray-900">
                    {published}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full bg-yellow-500" />

                    <span className="text-sm text-gray-600">
                      Drafts
                    </span>
                  </div>

                  <span className="font-semibold text-gray-900">
                    {drafts}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full bg-gray-400" />

                    <span className="text-sm text-gray-600">
                      Archived
                    </span>
                  </div>

                  <span className="font-semibold text-gray-900">
                    {archived}
                  </span>
                </div>

              </div>

              {/* Bottom Message */}
              <div className="mt-7 rounded-xl bg-blue-50 p-4">
                <p className="text-sm font-medium text-blue-900">
                  Keep your projects organized
                </p>

                <p className="mt-1 text-xs leading-5 text-blue-700">
                  Review drafts regularly and keep published
                  projects up to date.
                </p>
              </div>

            </div>
          </div>
        </div>
      </main>

      {/* ============================= */}
      {/* New Project Modal */}
      {/* ============================= */}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Create New Project
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Add a new project to your dashboard.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="cursor-pointer rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={handleCreateProject}
              className="space-y-5 p-5 sm:p-6"
            >

              {/* Project Name */}
              <div>
                <label
                  htmlFor="title"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Project Name
                </label>

                <input
                  id="title"
                  name="title"
                  type="text"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter project name"
                  className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>

              {/* Status */}
              <div>
                <label
                  htmlFor="status"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Status
                </label>

                <select
                  id="status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="Draft">
                    Draft
                  </option>

                  <option value="Published">
                    Published
                  </option>

                  <option value="Archived">
                    Archived
                  </option>
                </select>
              </div>

              {/* Buttons */}
              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="cursor-pointer rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="cursor-pointer rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                  Create Project
                </button>

              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

