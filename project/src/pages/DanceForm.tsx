import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Play, Image, BookOpen, MapPin, Clock, Star, ArrowLeft } from 'lucide-react';
import { getAllDances, getStateByDance } from '../data/danceData';

const DanceForm = () => {
  const { danceForm } = useParams();
  
  const allDances = getAllDances();
  const currentDance = allDances.find(dance => 
    dance.name.toLowerCase().replace(/\s+/g, '-') === danceForm?.toLowerCase()
  );

  const stateKey = currentDance ? getStateByDance(currentDance.name) : null;
  const stateName = stateKey ? stateKey.split('-').map(word => 
    word.charAt(0).toUpperCase() + word.slice(1)
  ).join(' ') : null;

  if (!currentDance) {
    return (
      <div className="min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Dance Form Not Found</h1>
          <p className="text-xl text-gray-600 mb-8">
            The dance form you're looking for doesn't exist in our database.
          </p>
          <Link
            to="/search"
            className="bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors"
          >
            Search All Dance Forms
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <div className="mb-8">
          <Link
            to="/search"
            className="inline-flex items-center text-orange-600 hover:text-orange-700 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Search
          </Link>
        </div>

        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl text-white p-12 mb-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-4">{currentDance.name}</h1>
            <div className="flex items-center justify-center space-x-6 text-orange-100 mb-6">
              {stateName && (
                <div className="flex items-center space-x-2">
                  <MapPin size={20} />
                  <Link 
                    to={`/state/${stateKey}`}
                    className="hover:text-white transition-colors"
                  >
                    {stateName}
                  </Link>
                </div>
              )}
              <div className="flex items-center space-x-2">
                <Star size={20} />
                <span className="capitalize">{currentDance.category}</span>
              </div>
            </div>
            <p className="text-xl text-orange-100">{currentDance.description}</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="lg:col-span-2 space-y-8">
            {/* History & Significance */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <BookOpen className="text-orange-600 mr-3" size={24} />
                Cultural Significance & History
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Cultural Significance</h3>
                  <p className="text-gray-700">{currentDance.significance}</p>
                </div>
                {currentDance.history && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Historical Background</h3>
                    <p className="text-gray-700">{currentDance.history}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Sample Video */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Play className="text-orange-600 mr-3" size={24} />
                Sample Performance
              </h2>
              <div className="aspect-video bg-gradient-to-br from-orange-400 to-red-500 rounded-lg flex items-center justify-center">
                <div className="text-center text-white">
                  <Play size={64} className="mx-auto mb-4" />
                  <p className="text-lg font-medium">Sample {currentDance.name} Performance</p>
                  <p className="text-orange-100">Traditional performance demonstration</p>
                  <p className="text-sm text-orange-200 mt-2">
                    Video content would be embedded here in production
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {currentDance.techniques && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Key Techniques</h3>
                <ul className="space-y-2">
                  {currentDance.techniques.map((technique, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-orange-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{technique}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {(currentDance.costume || currentDance.music) && (
              <div className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Costume & Music</h3>
                <div className="space-y-4">
                  {currentDance.costume && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Traditional Costume</h4>
                      <p className="text-gray-700 text-sm">{currentDance.costume}</p>
                    </div>
                  )}
                  {currentDance.music && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Musical Accompaniment</h4>
                      <p className="text-gray-700 text-sm">{currentDance.music}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="bg-gradient-to-br from-orange-600 to-red-600 rounded-xl shadow-lg p-6 text-white">
              <h3 className="text-lg font-bold mb-4">Explore More</h3>
              <div className="space-y-3">
                {stateKey && (
                  <Link
                    to={`/state/${stateKey}`}
                    className="block bg-white/20 hover:bg-white/30 rounded-lg p-3 transition-colors"
                  >
                    <div className="font-medium">More from {stateName}</div>
                    <div className="text-sm text-orange-100">Discover other dance forms</div>
                  </Link>
                )}
                <Link
                  to="/search"
                  className="block bg-white/20 hover:bg-white/30 rounded-lg p-3 transition-colors"
                >
                  <div className="font-medium">Search All Forms</div>
                  <div className="text-sm text-orange-100">Explore our complete database</div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Steps & Techniques */}
        {currentDance.steps && currentDance.steps.length > 0 && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
              <Image className="text-orange-600 mr-3" size={24} />
              Fundamental Steps & Movements
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {currentDance.steps.map((step, index) => (
                <div key={index} className="group">
                  <div className="h-40 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg mb-4 overflow-hidden">
                    <img
                      src={step.image}
                      alt={step.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{step.name}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Related Dance Forms */}
        {stateKey && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
              More Dance Forms from {stateName}
            </h2>
            <div className="text-center">
              <Link
                to={`/state/${stateKey}`}
                className="bg-orange-600 text-white px-8 py-3 rounded-lg hover:bg-orange-700 transition-colors inline-flex items-center space-x-2"
              >
                <span>Explore {stateName}</span>
                <ArrowLeft size={16} className="rotate-180" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DanceForm;