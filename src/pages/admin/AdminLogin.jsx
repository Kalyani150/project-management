
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const navigate = useNavigate();

  // Email keyboard validation
  const handleEmailKeyDown = (e) => {
    const allowedKeys = [
      "Backspace",
      "Delete",
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown",
      "Tab",
      "Home",
      "End",
    ];

    if (
      allowedKeys.includes(e.key) ||
      /^[a-zA-Z0-9@._+-]$/.test(e.key)
    ) {
      return;
    }

    e.preventDefault();
  };

  // Password keyboard validation
  const handlePasswordKeyDown = (e) => {
    const allowedKeys = [
      "Backspace",
      "Delete",
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown",
      "Tab",
      "Home",
      "End",
    ];

    if (
      allowedKeys.includes(e.key) ||
      /^[a-zA-Z0-9!@#$%^&*()_+\-=[\]{};:',.?/|~`]$/.test(e.key)
    ) {
      return;
    }

    e.preventDefault();
  };

  // Remove unwanted characters when typing/pasting email
  const handleEmailInput = (e) => {
    e.target.value = e.target.value.replace(
      /[^a-zA-Z0-9@._+-]/g,
      ""
    );
  };

  // Remove unwanted characters when typing/pasting password
  const handlePasswordInput = (e) => {
    e.target.value = e.target.value.replace(
      /[\s<>'"\\]/g,
      ""
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary login
    navigate("/admin/dashboard");
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl">

        <h1 className="text-3xl font-bold">
          Admin Login
        </h1>

        <p className="mt-2 text-gray-500">
          Sign in to access the admin dashboard.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          {/* Email */}
          <div>
            <label className="mb-2 block font-medium">
              Email
            </label>

            <input
              type="email"
              placeholder="admin@example.com"
              className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              required
              onKeyDown={handleEmailKeyDown}
              onInput={handleEmailInput}
              autoComplete="email"
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block font-medium">
              Password
            </label>

            <input
              type="password"
              placeholder="********"
              className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              required
              onKeyDown={handlePasswordKeyDown}
              onInput={handlePasswordInput}
              autoComplete="current-password"
            />
          </div>

          {/* Sign In */}
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white hover:bg-blue-700"
          >
            Sign In
          </button>

          {/* Back to Login */}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="w-full pt-2 text-center text-sm text-blue-600 hover:underline"
          >
            Back to Login
          </button>

        </form>

      </div>
    </section>
  );
}

