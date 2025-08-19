import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { statesData } from '../data/danceData';

const Explore = () => {
  const [selectedState, setSelectedState] = useState<string | null>(null);

  const statesList = Object.entries(statesData).map(([key, data]) => ({
    key,
    ...data
  }));

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Explore India's Dance Heritage
          </h1>
          <p className="text-xl text-gray-600">
            Click on any state to discover its traditional dance forms
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Interactive Map */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="relative w-full h-96 bg-gradient-to-br from-orange-100 to-red-100 rounded-lg overflow-hidden">
                {/* India Map Outline */}
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path
                    d="M20,20 Q30,15 40,20 Q50,25 60,20 Q70,15 80,25 L85,35 Q80,45 75,55 L70,65 Q65,75 55,80 L45,85 Q35,80 25,75 L20,65 Q15,55 20,45 L25,35 Z"
                    fill="url(#gradient)"
                    stroke="#f97316"
                    strokeWidth="0.5"
                    className="drop-shadow-sm"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fed7aa" />
                      <stop offset="100%" stopColor="#fb923c" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* State Markers */}
                {statesList.map((state, index) => (
                  <button
                    key={index}
                    className={`absolute w-4 h-4 rounded-full transition-all duration-200 ${
                      selectedState === state.key
                        ? 'bg-red-600 scale-150 ring-4 ring-red-200'
                        : 'bg-orange-500 hover:bg-red-500 hover:scale-125'
                    }`}
                    style={{
                      left: `${state.coordinates.x}%`,
                      top: `${state.coordinates.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    onClick={() => setSelectedState(selectedState === state.key ? null : state.key)}
                    title={state.name}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* State Information Panel */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {selectedState ? statesData[selectedState]?.name : 'Select a State'}
              </h3>
              
              {selectedState ? (
                <div>
                  <p className="text-gray-600 mb-4">
                    {statesData[selectedState]?.description}
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    Traditional dance forms from {statesData[selectedState]?.name}:
                  </p>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {statesData[selectedState]?.dances.map((dance, index) => (
                      <Link
                        key={index}
                        to={`/dance/${dance.name.toLowerCase().replace(/\s+/g, '-')}`}
                        className="block bg-gradient-to-r from-orange-50 to-red-50 p-4 rounded-lg hover:from-orange-100 hover:to-red-100 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="font-medium text-gray-900 group-hover:text-orange-600">
                              {dance.name}
                            </span>
                            <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                              dance.category === 'classical' 
                                ? 'bg-purple-100 text-purple-800' 
                                : dance.category === 'folk'
                                ? 'bg-green-100 text-green-800'
                                : dance.category === 'tribal'
                                ? 'bg-blue-100 text-blue-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {dance.category}
                            </span>
                          </div>
                          <span className="text-orange-500">→</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{dance.description}</p>
                      </Link>
                    ))}
                  </div>
                  <Link
                    to={`/state/${selectedState}`}
                    className="inline-block mt-4 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
                  >
                    View All from {statesData[selectedState]?.name}
                  </Link>
                </div>
              ) : (
                <p className="text-gray-500">
                  Click on any state marker on the map to explore its dance traditions.
                </p>
              )}
            </div>

            {/* Quick Stats */}
            <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-xl shadow-lg p-6 text-white">
              <h4 className="font-bold mb-4">Quick Facts</h4>
              <div className="space-y-2 text-sm">
                <div>• 8 Classical dance forms</div>
                <div>• 200+ Folk dance varieties</div>
                <div>• Every state has unique traditions</div>
                <div>• Dating back 5000+ years</div>
                <div>• UNESCO recognized heritage</div>
              </div>
            </div>
          </div>
        </div>

        {/* States Grid */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            All States & Union Territories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {statesList.map((state) => (
              <Link
                key={state.key}
                to={`/state/${state.key}`}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow group"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-600">
                  {state.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3">{state.description}</p>
                <div className="text-sm text-orange-600 font-medium">
                  {state.dances.length} dance form{state.dances.length !== 1 ? 's' : ''}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;