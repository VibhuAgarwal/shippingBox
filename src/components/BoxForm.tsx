import { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { COUNTRIES } from '../types';

interface BoxFormProps {
  onSave: (boxData: {
    receiverName: string;
    weight: number;
    boxColor: string;
    destinationCountry: string;
  }) => void;
}

export default function BoxForm({ onSave }: BoxFormProps) {
  const [receiverName, setReceiverName] = useState('');
  const [weight, setWeight] = useState('');
  const [boxColor, setBoxColor] = useState('#ffffff');
  const [destinationCountry, setDestinationCountry] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const hexToRgb = (hex: string): string => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (result) {
      return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
    }
    return '255, 255, 255';
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!receiverName.trim()) {
      newErrors.receiverName = 'Receiver name is required';
    }

    if (!weight.trim()) {
      newErrors.weight = 'Weight is required';
    } else {
      const weightNum = parseFloat(weight);
      if (isNaN(weightNum)) {
        newErrors.weight = 'Weight must be a valid number';
      } else if (weightNum < 0) {
        newErrors.weight = 'Weight cannot be negative. Please enter a valid positive value.';
      }
    }

    if (!destinationCountry) {
      newErrors.destinationCountry = 'Destination country is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleWeightChange = (value: string) => {
    const num = parseFloat(value);
    if (value && !isNaN(num) && num < 0) {
      setWeight('0');
      setErrors({ ...errors, weight: 'Negative values are not permitted. Weight has been set to zero.' });
    } else {
      setWeight(value);
      if (errors.weight) {
        const newErrors = { ...errors };
        delete newErrors.weight;
        setErrors(newErrors);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const weightNum = parseFloat(weight);
    if (weightNum < 0) {
      setErrors({ weight: 'Negative values are not permitted. Please enter a valid positive value.' });
      setWeight('0');
      return;
    }

    onSave({
      receiverName: receiverName.trim(),
      weight: weightNum,
      boxColor: hexToRgb(boxColor),
      destinationCountry,
    });

    setReceiverName('');
    setWeight('');
    setBoxColor('#ffffff');
    setDestinationCountry('');
    setErrors({});
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Add Shipping Box</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="receiverName" className="block text-sm font-medium text-gray-700 mb-2">
              Receiver Name *
            </label>
            <input
              type="text"
              id="receiverName"
              value={receiverName}
              onChange={(e) => {
                setReceiverName(e.target.value);
                if (errors.receiverName) {
                  const newErrors = { ...errors };
                  delete newErrors.receiverName;
                  setErrors(newErrors);
                }
              }}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.receiverName ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter receiver name"
            />
            {errors.receiverName && (
              <div className="mt-2 flex items-center gap-2 text-red-600 text-sm">
                <AlertCircle className="w-4 h-4" />
                <span>{errors.receiverName}</span>
              </div>
            )}
          </div>

          <div>
            <label htmlFor="weight" className="block text-sm font-medium text-gray-700 mb-2">
              Weight (kg) *
            </label>
            <input
              type="number"
              id="weight"
              value={weight}
              onChange={(e) => handleWeightChange(e.target.value)}
              step="0.01"
              min="0"
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.weight ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter weight in kilograms"
            />
            {errors.weight && (
              <div className="mt-2 flex items-center gap-2 text-red-600 text-sm">
                <AlertCircle className="w-4 h-4" />
                <span>{errors.weight}</span>
              </div>
            )}
          </div>

          <div>
            <label htmlFor="boxColor" className="block text-sm font-medium text-gray-700 mb-2">
              Box Color *
            </label>
            <div className="flex items-center gap-4">
              <input
                type="color"
                id="boxColor"
                value={boxColor}
                onChange={(e) => setBoxColor(e.target.value)}
                className="w-20 h-12 border-2 border-gray-300 rounded-lg cursor-pointer mt-4"
              />
              <div className="flex-1">
                <div className="text-sm text-gray-600">
                  Selected: RGB({hexToRgb(boxColor)})
                </div>
                <div
                  className="mt-2 h-12 rounded-lg border-2 border-gray-300"
                  style={{ backgroundColor: boxColor }}
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="destinationCountry" className="block text-sm font-medium text-gray-700 mb-2">
              Destination Country *
            </label>
            <select
              id="destinationCountry"
              value={destinationCountry}
              onChange={(e) => {
                setDestinationCountry(e.target.value);
                if (errors.destinationCountry) {
                  const newErrors = { ...errors };
                  delete newErrors.destinationCountry;
                  setErrors(newErrors);
                }
              }}
              className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.destinationCountry ? 'border-red-500' : 'border-gray-300'
              }`}
            >
              <option value="">Select a country</option>
              {COUNTRIES.map((country) => (
                <option key={country.name} value={country.name}>
                  {country.name} ({country.multiplier} INR per kg)
                </option>
              ))}
            </select>
            {errors.destinationCountry && (
              <div className="mt-2 flex items-center gap-2 text-red-600 text-sm">
                <AlertCircle className="w-4 h-4" />
                <span>{errors.destinationCountry}</span>
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors focus:ring-4 focus:ring-blue-300"
          >
            Save Box
          </button>
        </form>
      </div>
    </div>
  );
}
