'use client';

export default function Activities() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white dark:bg-gray-800 shadow-lg">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Navigation
          </h2>
          <nav className="space-y-2">
            <a
              href="/dashboard"
              className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition duration-150"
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
              className="block px-4 py-2 bg-indigo-100 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300 rounded-md transition duration-150"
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
                  Activities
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
                Recent Activities
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                View your recent activities and history.
              </p>
              <div className="space-y-4">
                <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                        Logged in
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        You signed in to your account
                      </p>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      2 hours ago
                    </span>
                  </div>
                </div>
                <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                        Profile Updated
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        You updated your profile information
                      </p>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      1 day ago
                    </span>
                  </div>
                </div>
                <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                        Settings Changed
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        You modified your account settings
                      </p>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      3 days ago
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
