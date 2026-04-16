import { render } from "@testing-library/react";
import { screen, fireEvent } from "@testing-library/dom";
import { describe, test, expect, vi, beforeEach } from "vitest";
import { LoginPage } from "../pages/LoginPage";
import { MemoryRouter } from "react-router-dom";
import * as authHook from "../hooks/useAuth";

vi.mock("../components/Layout", () => ({
  Layout: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("../hooks/useAuth");

describe("LoginPage Integration", () => {
  const mockLogin = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
    (authHook.useAuth as any).mockReturnValue({
      login: mockLogin,
      isLoading: false,
      isError: false,
      error: null,
    });
  });

  test("renders login form with all fields", () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>,
    );

    expect(screen.getByLabelText(/email address/i)).toBeDefined();
    expect(screen.getByLabelText(/password/i)).toBeDefined();
    expect(screen.getByRole("button", { name: /^Sign In$/ })).toBeDefined();
  });

  test("calls login function on form submit", async () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByPlaceholderText(/johndoe@test.com/i), {
      target: { value: "test@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText(/••••••••/i), {
      target: { value: "password123" },
    });

    fireEvent.click(screen.getByRole("button", { name: /^Sign In$/ }));

    expect(mockLogin).toHaveBeenCalledWith({
      email: "test@example.com",
      password: "password123",
    });
  });

  test('calls admin login on "Sign In As Admin" click', () => {
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>,
    );

    fireEvent.click(screen.getByText(/sign in as admin/i));

    expect(mockLogin).toHaveBeenCalledWith({
      email: "admin@loyalty.dev",
      password: "admin1234",
    });
  });

  test("shows loading state on button when authenticated", () => {
    (authHook.useAuth as any).mockReturnValue({
      login: mockLogin,
      isLoading: true,
      isError: false,
      error: null,
    });

    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>,
    );

    expect(screen.getByText(/signing in.../i)).toBeDefined();
    expect(
      screen.getByRole("button", { name: /signing in.../i }),
    ).toHaveProperty("disabled", true);
  });
});
