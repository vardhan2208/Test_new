import React, { useState } from 'react';
import { Search as SearchIcon, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAllDances, searchDances, getStateByDance } from '../data/danceData';

const Search = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const allDances = getAllDances();
  const filteredDances = searchTerm 
    ? searchDances(searchTerm, selectedCategory === 'all' ? undefined : selectedCategory)
    : allDances.filter(dance => selectedCategory === 'all' || dance.category === selectedCategory);

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Search Dance Forms
          </h1>
          <p className="text-xl text-gray-600">
            Discover India's rich dance heritage - {allDances.length} dance forms from across the nation
          </p>
        </div>

        {/* Search Controls */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by dance name, description, or significance..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter size={20} className="text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Categories</option>
                <option value="classical">Classical</option>
                <option value="folk">Folk</option>
                <option value="tribal">Tribal</option>
                <option value="devotional">Devotional</option>
              </select>
            </div>
          </div>
        </div>

        {/* Search Results */}
        <div className="mb-6">
          <p className="text-gray-600">
            Found {filteredDances.length} dance form{filteredDances.length !== 1 ? 's' : ''}
            {searchTerm && ` for "${searchTerm}"`}
            {selectedCategory !== 'all' && ` in ${selectedCategory} category`}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDances.map((dance, index) => {
            const stateKey = getStateByDance(dance.name);
            return (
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
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{dance.name}</h3>
                  {stateKey && (
                    <Link
                      to={`/state/${stateKey}`}
                      className="text-orange-600 font-medium mb-3 hover:text-orange-700 inline-block"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {stateKey.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                    </Link>
                  )}
                  <p className="text-gray-600 text-sm mb-2">{dance.description}</p>
                  <p className="text-gray-500 text-xs italic">{dance.significance}</p>
                </div>
              </Link>
            );
          })}
        </div>

        {filteredDances.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <SearchIcon size={48} className="mx-auto" />
            </div>
            <h3 className="text-xl font-medium text-gray-600 mb-2">No dance forms found</h3>
            <p className="text-gray-500">Try adjusting your search terms or filters</p>
          </div>
        )}

        {/* Category Statistics */}
        <div className="mt-16 bg-gradient-to-r from-orange-600 to-red-600 rounded-xl shadow-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-6 text-center">Dance Forms by Category</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">
                {allDances.filter(d => d.category === 'classical').length}
              </div>
              <div className="text-orange-200">Classical</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">
                {allDances.filter(d => d.category === 'folk').length}
              </div>
              <div className="text-orange-200">Folk</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">
                {allDances.filter(d => d.category === 'tribal').length}
              </div>
              <div className="text-orange-200">Tribal</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">
                {allDances.filter(d => d.category === 'devotional').length}
              </div>
              <div className="text-orange-200">Devotional</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;