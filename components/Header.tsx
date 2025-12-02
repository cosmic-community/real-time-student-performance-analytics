export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">📊</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                Performance Analytics
              </h1>
              <p className="text-sm text-gray-500">Statistical Grade Tracking</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}