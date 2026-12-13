import React, { useState } from "react";
import AddProduct from "./AddProduct";
import AllProducts from "./AllProducts";
import OrderPage from "./OrderPage";
import PlainButton from "../buttons/PlainButton";

const actual = {
  userName: "apsan",
  password: "password",
};

const DashboardPage = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [screen, setScreen] = useState(0);
  const [login, setLogin] = useState(false);
  const [loginError, setLoginError] = useState(false);

  const handleLogin = () => {
    if (
      userName.trim() === actual.userName &&
      password === actual.password
    ) {
      setLogin(true);
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    setLogin(false);
    setUserName("");
    setPassword("");
    setScreen(0);
  };

  // Login Screen
  if (!login) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">

        <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-white p-6 shadow-2xl md:p-8">

          {/* Logo */}
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold text-primary">
              Tech Lake
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Admin Dashboard
            </p>
          </div>

          {/* Username */}
          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold text-gray-600">
              Username
            </label>

            <input
              type="text"
              value={userName}
              onChange={(e) => {
                setUserName(e.target.value);
                setLoginError(false);
              }}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="Enter username"
            />
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className="mb-2 block text-sm font-semibold text-gray-600">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setLoginError(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleLogin();
                }
              }}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-800 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
              placeholder="Enter password"
            />
          </div>

          {/* Error */}
          {loginError && (
            <p className="mb-4 rounded-lg bg-red-50 p-3 text-center text-sm font-medium text-red-500">
              Incorrect username or password.
            </p>
          )}

          {/* Login */}
          <PlainButton
            title="Login"
            onClick={handleLogin}
          />

        </div>
      </div>
    );
  }

  // Dashboard
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Sidebar */}
      <aside className="hidden w-64 flex-col bg-slate-950 p-5 md:flex">

        {/* Logo */}
        <div className="mb-10">
          <h1 className="text-2xl font-bold text-primary">
            Tech Lake
          </h1>

          <p className="mt-1 text-xs text-gray-500">
            Admin Dashboard
          </p>
        </div>

        {/* Navigation */}
        <nav className="flex flex-1 flex-col gap-3">

          <button
            onClick={() => setScreen(0)}
            className={`rounded-xl px-4 py-3 text-left font-medium transition ${
              screen === 0
                ? "bg-primary text-white shadow-lg"
                : "text-gray-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            Products
          </button>

          <button
            onClick={() => setScreen(1)}
            className={`rounded-xl px-4 py-3 text-left font-medium transition ${
              screen === 1
                ? "bg-primary text-white shadow-lg"
                : "text-gray-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            Add Product
          </button>

          <button
            onClick={() => setScreen(2)}
            className={`rounded-xl px-4 py-3 text-left font-medium transition ${
              screen === 2
                ? "bg-primary text-white shadow-lg"
                : "text-gray-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            Orders
          </button>

        </nav>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="rounded-xl px-4 py-3 text-left font-medium text-red-400 transition hover:bg-red-500/10 hover:text-red-300"
        >
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1">

        {/* Mobile Message */}
        <div className="flex min-h-screen items-center justify-center px-6 text-center md:hidden">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Admin Dashboard
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Please use a larger screen to manage your Tech Lake store.
            </p>
          </div>
        </div>

        {/* Desktop Content */}
        <div className="hidden min-h-screen md:flex">
          {screen === 0 && <AllProducts />}
          {screen === 1 && <AddProduct />}
          {screen === 2 && <OrderPage />}
        </div>

      </main>
    </div>
  );
};

export default DashboardPage;