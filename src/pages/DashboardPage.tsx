import { useAuth } from "../contexts/AuthContext";

export default function DashboardPage() {
  const { firebaseUser, userProfile, logout } = useAuth();

  const displayName = userProfile?.name ?? firebaseUser?.displayName ?? "User";
  const email = userProfile?.email ?? firebaseUser?.email ?? "";

  const planExpiry = userProfile?.current_plan_expires_at
    ? new Date(userProfile.current_plan_expires_at).toLocaleDateString()
    : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4">
        <span className="text-lg font-bold text-indigo-600">RunAI</span>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">{email}</span>
          <button
            onClick={logout}
            className="rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
          >
            Sign out
          </button>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="mb-1 text-2xl font-bold text-gray-900">
          Welcome, {displayName}
        </h1>
        <p className="mb-8 text-sm text-gray-500">Here's your account overview.</p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Points */}
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Points remaining
            </p>
            <p className="mt-1 text-3xl font-bold text-indigo-600">
              {userProfile?.points_remaining ?? 0}
            </p>
          </div>

          {/* Add-on points */}
          <div className="rounded-xl border border-gray-200 bg-white p-6">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Add-on points
            </p>
            <p className="mt-1 text-3xl font-bold text-gray-800">
              {userProfile?.add_on_remaining ?? 0}
            </p>
          </div>

          {/* Plan */}
          <div className="rounded-xl border border-gray-200 bg-white p-6 sm:col-span-2">
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
              Current plan
            </p>
            {userProfile?.current_plan_id ? (
              <div className="mt-1 flex items-center gap-3">
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700">
                  Active
                </span>
                {planExpiry && (
                  <span className="text-sm text-gray-500">
                    Expires {planExpiry}
                  </span>
                )}
              </div>
            ) : (
              <p className="mt-1 text-sm text-gray-500">No active plan</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
