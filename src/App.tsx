import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import BoxForm from './components/BoxForm';
import BoxTable from './components/BoxTable';
import { Box, COUNTRIES } from './types';

const STORAGE_KEY = 'shipping_boxes';

function App() {
  const [activeView, setActiveView] = useState<'form' | 'list'>('form');
  const [boxes, setBoxes] = useState<Box[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedBoxes = localStorage.getItem(STORAGE_KEY);
    if (savedBoxes) {
      try {
        const parsedBoxes = JSON.parse(savedBoxes).map((box: any) => ({
          ...box,
          createdAt: new Date(box.createdAt),
        }));
        setBoxes(parsedBoxes);
      } catch (error) {
        console.error('Failed to parse saved boxes:', error);
      }
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(boxes));
    }
  }, [boxes, isLoading]);

  const handleSaveBox = (boxData: {
    receiverName: string;
    weight: number;
    boxColor: string;
    destinationCountry: string;
  }) => {
    const country = COUNTRIES.find(c => c.name === boxData.destinationCountry);
    if (!country) return;

    const shippingCost = boxData.weight * country.multiplier;

    const newBox: Box = {
      id: crypto.randomUUID(),
      receiverName: boxData.receiverName,
      weight: boxData.weight,
      boxColor: boxData.boxColor,
      destinationCountry: boxData.destinationCountry,
      shippingCost,
      createdAt: new Date(),
    };

    setBoxes(prevBoxes => [...prevBoxes, newBox]);
    setActiveView('list');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Navbar activeView={activeView} onViewChange={setActiveView} />

      <main className="py-8 px-4 sm:px-6 lg:px-8">
        {activeView === 'form' ? (
          <BoxForm onSave={handleSaveBox} />
        ) : (
          <BoxTable boxes={boxes} />
        )}
      </main>
    </div>
  );
}

export default App;
