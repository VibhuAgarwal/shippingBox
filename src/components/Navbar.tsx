import { Package } from 'lucide-react';

interface NavbarProps {
  activeView: 'form' | 'list';
  onViewChange: (view: 'form' | 'list') => void;
}

export default function Navbar({ activeView, onViewChange }: NavbarProps) {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2">
            <Package className="w-8 h-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">Shipping Box Calculator</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onViewChange('form')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeView === 'form'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Add Box
            </button>
            <button
              onClick={() => onViewChange('list')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                activeView === 'list'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              View Boxes
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
