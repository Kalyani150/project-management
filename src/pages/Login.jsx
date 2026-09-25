
import { Link } from "react-router-dom";

export default function Login() {
  // Email: allow only letters, numbers, @, ., _, -, +
  const handleEmailKeyDown = (e) => {
    const allowedKeys = [
      "Backspace",
      "Delete",
      "ArrowLeft",
      "ArrowRight",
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

  // Password: allow letters, numbers and common special characters
  const handlePasswordKeyDown = (e) => {
    const allowedKeys = [
      "Backspace",
      "Delete",
      "ArrowLeft",
      "ArrowRight",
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

  // Also clean pasted/input content
  const handleEmailInput = (e) => {
    e.target.value = e.target.value.replace(/[^a-zA-Z0-9@._+-]/g, "");
  };

  const handlePasswordInput = (e) => {
    e.target.value = e.target.value.replace(
      /[\s<>'"\\]/g,
      ""
    );
  };

  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-gray-50">
      <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-lg">

        <h1 className="text-3xl font-bold">
          Login
        </h1>

        <p className="mt-2 text-gray-500">
          Login to your account
        </p>

        <form className="mt-8 space-y-5">

          {/* Email */}
          <div>
            <label className="mb-2 block font-medium">
              Email
            </label>

            <input
              type="email"
              className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              placeholder="you@example.com"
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
              className="w-full rounded-lg border px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              placeholder="********"
              onKeyDown={handlePasswordKeyDown}
              onInput={handlePasswordInput}
              autoComplete="current-password"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 font-medium text-white transition hover:bg-blue-700"
          >
            Login
          </button>

        </form>

        <Link
          to="/admin/login"
          className="mt-6 block text-center text-sm text-blue-600 hover:underline"
        >
          Admin Login
        </Link>

      </div>
    </section>
  );
}

