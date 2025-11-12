import { Package } from 'lucide-react';
import { Box } from '../types';

interface BoxTableProps {
  boxes: Box[];
}

export default function BoxTable({ boxes }: BoxTableProps) {
  const rgbToHex = (rgb: string): string => {
    const values = rgb.split(',').map(v => parseInt(v.trim()));
    if (values.length === 3) {
      return `#${values.map(v => v.toString(16).padStart(2, '0')).join('')}`;
    }
    return '#ffffff';
  };

  if (boxes.length === 0) {
    return (
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-12 text-center">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No Boxes Yet</h3>
          <p className="text-gray-600">Start by adding your first shipping box using the form.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Shipping Boxes</h2>
          <p className="text-gray-600 mt-1">Total boxes: {boxes.length}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Receiver Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Weight (kg)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Box Color
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Destination
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Shipping Cost
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {boxes.map((box) => (
                <tr key={box.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{box.receiverName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{box.weight.toFixed(2)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded border-2 border-gray-300 shadow-sm"
                        style={{ backgroundColor: rgbToHex(box.boxColor) }}
                      />
                      <span className="text-sm text-gray-600">RGB({box.boxColor})</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{box.destinationCountry}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-semibold text-green-600">
                      ₹{box.shippingCost.toFixed(2)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">
              Showing {boxes.length} {boxes.length === 1 ? 'box' : 'boxes'}
            </span>
            <span className="text-sm font-semibold text-gray-900">
              Total Cost: ₹{boxes.reduce((sum, box) => sum + box.shippingCost, 0).toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
