'use client';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white dark:bg-gray-800 shadow-lg">
        <div className="p-6">
          {/* <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Navigation
          </h2> */}
          <nav className="space-y-2">
            <a
              href="/dashboard"
              className="block px-4 py-2 bg-indigo-100 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 rounded-md transition duration-150"
            >
              Dashboard Home
            </a>
            <a
              href="/dashboard/profile"
              className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition duration-150"
            >
              Profile
            </a>
            <a
              href="/dashboard/activities"
              className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition duration-150"
            >
              Activities
            </a>
            <a
              href="/dashboard/settings"
              className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition duration-150"
            >
              Settings
            </a>
            <button
              className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition duration-150"
              onClick={() => window.location.href = '/'}
            >
              Logout
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <nav className="bg-white dark:bg-gray-800 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex items-center">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                  Dashboard
                </h1>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-gray-700 dark:text-gray-300 text-sm">
                  Welcome back!
                </span>
              </div>
            </div>
          </div>
        </nav>
        <div className="py-12 px-4 sm:px-6 lg:px-8 flex-1">
          <div className="max-w-4xl">
            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Welcome to your Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            You have successfully signed in. This is your personal dashboard.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
                Profile
              </h3>
              <p className="text-blue-700 dark:text-blue-300">
                Manage your account settings and preferences.
              </p>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-green-900 dark:text-green-100 mb-2">
                Activities
              </h3>
              <p className="text-green-700 dark:text-green-300">
                View your recent activities and history.
              </p>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-purple-900 dark:text-purple-100 mb-2">
                Settings
              </h3>
              <p className="text-purple-700 dark:text-purple-300">
                Configure your application settings.
              </p>
            </div>
          </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
