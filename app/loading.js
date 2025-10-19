export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-3">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-gray-600 text-sm tracking-wide">
        Loading, please wait...
      </p>
    </div>
  );
}
