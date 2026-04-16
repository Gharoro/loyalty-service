import { Layout } from "../components/Layout";
import { users } from "../mock/data.ts";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

export const TestAccountsPage = () => {
  return (
    <Layout>
      <div className="p-4 md:p-8 max-w-7xl mx-auto fade-in">
        <Link
          to="/login"
          className="inline-flex items-center gap-1 text-muted hover:text-primary transition-colors mb-6 font-medium text-sm"
        >
          <ChevronLeft size={16} /> Back to Login
        </Link>
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Valid Test Accounts</h1>
          <p className="text-muted">
            Use these credentials to test the fake frontend login.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            className="card border-t-4"
            style={{ borderColor: "var(--primary)" }}
          >
            <h2 className="text-xl font-bold mb-4">Customer Accounts</h2>
            <div className="space-y-4">
              {users
                .filter((u) => u.role === "customer")
                .slice(0, 4)
                .map((user) => (
                  <div
                    key={user.id}
                    className="p-3 bg-gray-50 rounded-lg border border-color"
                  >
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-sm text-muted mb-2">
                      Email: {user.email}
                    </p>
                    <div className="text-xs bg-gray-200 inline-block px-2 py-1 rounded font-mono">
                      Password: password
                    </div>
                  </div>
                ))}
            </div>
          </div>

          <div
            className="card border-t-4"
            style={{ borderColor: "var(--warning)" }}
          >
            <h2 className="text-xl font-bold mb-4">Admin Account</h2>
            <div className="space-y-4">
              {users
                .filter((u) => u.role === "admin")
                .map((user) => (
                  <div
                    key={user.id}
                    className="p-3 bg-gray-50 rounded-lg border border-color"
                  >
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-sm text-muted mb-2">
                      Email: {user.email}
                    </p>
                    <div className="text-xs bg-gray-200 inline-block px-2 py-1 rounded font-mono text-danger">
                      Password: admin1234
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};
