/* eslint-disable @next/next/no-html-link-for-pages */
export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center text-center min-h-[60vh] space-y-4">
      <h1 className="text-6xl font-bold text-gray-800">404</h1>
      <p className="text-xl text-gray-600 max-w-md">
        The page you are looking for doesn’t exist or has been moved.
      </p>

      <a
        href="/"
        className="mt-4 inline-block px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm transition"
      >
        Back to Homepage
      </a>
    </div>
  );
}
