import { render } from "@testing-library/react";
import { screen, fireEvent } from "@testing-library/dom";
import { describe, test, expect, vi, beforeEach } from "vitest";
import { AdminDashboard } from "../pages/AdminDashboard";
import { MemoryRouter } from "react-router-dom";
import * as adminHook from "../hooks/useAdminDashboard";

vi.mock("../components/Layout", () => ({
  Layout: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("../hooks/useAdminDashboard");

const mockDashboardData = {
  data: [
    {
      id: 1,
      name: "John Test",
      email: "john@test.com",
      points: 500,
      badge: "silver",
      total_achievements: 2,
      cashback_balance: 15.0,
      achievements: [
        {
          key: "first",
          name: "First",
          description: "Desc",
          unlocked_at: "2026-01-01",
        },
      ],
    },
  ],
  summary: {
    total_customers: 1,
    total_points_awarded: 500,
    total_cashback_awarded: 15.0,
  },
  meta: {
    from: 1,
    to: 1,
    total: 1,
    current_page: 1,
    last_page: 1,
  },
};

describe("AdminDashboard Integration", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("renders loading state via skeletons", () => {
    (adminHook.useAdminDashboard as any).mockReturnValue({
      isLoading: true,
      data: null,
      error: null,
    });

    render(
      <MemoryRouter>
        <AdminDashboard />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Program Overview/i)).toBeDefined();
  });

  test("renders dashboard statistics correctly", () => {
    (adminHook.useAdminDashboard as any).mockReturnValue({
      isLoading: false,
      data: mockDashboardData,
      error: null,
    });

    render(
      <MemoryRouter>
        <AdminDashboard />
      </MemoryRouter>,
    );

    expect(screen.getAllByText(/Total Customers/i)[0]).toBeDefined();
    expect(screen.getAllByText("1")[0]).toBeDefined();
    expect(screen.getAllByText("500")[0]).toBeDefined();
  });

  test("opens achievement modal when row is clicked", async () => {
    (adminHook.useAdminDashboard as any).mockReturnValue({
      isLoading: false,
      data: mockDashboardData,
      error: null,
    });

    render(
      <MemoryRouter>
        <AdminDashboard />
      </MemoryRouter>,
    );

    const tableRow = screen.getByText("John Test").closest("tr");
    fireEvent.click(tableRow!);

    expect(screen.getByText(/John Test's Achievements/i)).toBeDefined();
    expect(screen.getByText("First")).toBeDefined();
  });

  test("handles error state gracefully", () => {
    (adminHook.useAdminDashboard as any).mockReturnValue({
      isLoading: false,
      data: null,
      error: new Error("Api Error"),
    });

    render(
      <MemoryRouter>
        <AdminDashboard />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Data Loading Error/i)).toBeDefined();
  });
});
