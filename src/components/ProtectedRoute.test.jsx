import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router";

import ProtectedRoute from "./ProtectedRoute.jsx";
import { useAuth } from "../hooks/useAuth.js";

// Mock authentication hook
vi.mock("../hooks/useAuth.js", () => ({
  useAuth: vi.fn(),
}));

describe("ProtectedRoute", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should redirect unauthenticated users to login", () => {
    useAuth.mockReturnValue({
      user: null,
      loading: false,
    });

    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route path="/login" element={<h1>Login Page</h1>} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<h1>Dashboard Page</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: "Login Page" }),
    ).toBeInTheDocument();
  });

  it("should allow authenticated users to access protected pages", () => {
    useAuth.mockReturnValue({
      user: { uid: "user-123" },
      loading: false,
    });

    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route path="/login" element={<h1>Login Page</h1>} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<h1>Dashboard Page</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", { name: "Dashboard Page" }),
    ).toBeInTheDocument();
  });

  it("should display loading while authentication is checking", () => {
    useAuth.mockReturnValue({
      user: null,
      loading: true,
    });

    render(
      <MemoryRouter initialEntries={["/dashboard"]}>
        <Routes>
          <Route path="/login" element={<h1>Login Page</h1>} />

          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<h1>Dashboard Page</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole("status")).toHaveTextContent("Loading menus…");
  });
});
