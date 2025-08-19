import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Clock, Users, Star } from 'lucide-react';
import { statesData } from '../data/danceData';

const StatePage = () => {
  const { stateName } = useParams();
  
  const currentState = statesData[stateName || ''];

  if (!currentState) {
    return (
      <div className="min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">State Not Found</h1>
          <p className="text-xl text-gray-600 mb-8">
            The state you're looking for doesn't exist in our database.
          </p>
          <Link
            to="/explore"
            className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors"
          >
            Explore All States
          </Link>
        </div>
      </div>
    );
  }

  const categoryStats = currentState.dances.reduce((acc, dance) => {
    acc[dance.category] = (acc[dance.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <MapPin className="text-orange-600" size={32} />
            <h1 className="text-4xl font-bold text-gray-900">{currentState.name}</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {currentState.description}
          </p>
        </div>

        {/* State Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Cultural Heritage</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                    <Users className="text-orange-600 mr-2" size={20} />
                    Cultural Context
                  </h3>
                  <p className="text-gray-700">{currentState.culture}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                    <Clock className="text-orange-600 mr-2" size={20} />
                    Historical Background
                  </h3>
                  <p className="text-gray-700">{currentState.history}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-xl shadow-lg p-6 text-white">
              <h3 className="text-xl font-bold mb-4">Quick Facts</h3>
              <div className="space-y-3">
                <div>
                  <div className="font-semibold">Dance Forms</div>
                  <div className="text-orange-100">{currentState.dances.length} documented</div>
                </div>
                <div>
                  <div className="font-semibold">Categories</div>
                  <div className="text-orange-100">{Object.keys(categoryStats).length} types</div>
                </div>
                <div>
                  <div className="font-semibold">Heritage Status</div>
                  <div className="text-orange-100">Protected & Preserved</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Dance Categories</h3>
              <div className="space-y-3">
                {Object.entries(categoryStats).map(([category, count]) => (
                  <div key={category} className="flex justify-between items-center">
                    <span className="capitalize text-gray-700">{category}</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      category === 'classical' 
                        ? 'bg-purple-100 text-purple-800' 
                        : category === 'folk'
                        ? 'bg-green-100 text-green-800'
                        : category === 'tribal'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Dance Forms */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Traditional Dance Forms of {currentState.name}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {currentState.dances.map((dance, index) => (
              <Link
                key={index}
                to={`/dance/${dance.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="h-48 bg-gradient-to-br from-orange-400 to-red-500 relative overflow-hidden">
                  <img
                    src={dance.image}
                    alt={dance.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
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
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{dance.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{dance.description}</p>
                  <div className="border-t pt-3">
                    <div className="flex items-center text-sm text-orange-600">
                      <Star size={14} className="mr-1" />
                      <span className="font-medium">Significance:</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{dance.significance}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-16 text-center">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/explore"
              className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors"
            >
              Explore Other States
            </Link>
            <Link
              to="/search"
              className="bg-white border-2 border-orange-600 text-orange-600 px-6 py-3 rounded-lg hover:bg-orange-50 transition-colors"
            >
              Search All Dance Forms
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatePage;