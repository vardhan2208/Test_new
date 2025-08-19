import React from 'react';
import { Link } from 'react-router-dom';
import { Map, Search, Play, Star } from 'lucide-react';
import { getAllDances } from '../data/danceData';

const Home = () => {
  const allDances = getAllDances();
  const classicalDances = allDances.filter(d => d.category === 'classical');
  const folkDances = allDances.filter(d => d.category === 'folk');
  const tribalDances = allDances.filter(d => d.category === 'tribal');
  const devotionalDances = allDances.filter(d => d.category === 'devotional');

  const featuredDances = [
    {
      name: 'Bharatanatyam',
      origin: 'Tamil Nadu',
      image: 'https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg',
      description: 'Ancient temple dance known for precise movements'
    },
    {
      name: 'Kathak',
      origin: 'North India',
      image: 'https://images.pexels.com/photos/4009402/pexels-photo-4009402.jpeg',
      description: 'Storytelling dance with intricate spins'
    },
    {
      name: 'Odissi',
      origin: 'Odisha',
      image: 'https://images.pexels.com/photos/3397786/pexels-photo-3397786.jpeg',
      description: 'Graceful dance inspired by temple sculptures'
    },
    {
      name: 'Kuchipudi',
      origin: 'Andhra Pradesh',
      image: 'https://images.pexels.com/photos/3861458/pexels-photo-3861458.jpeg',
      description: 'Dramatic dance combining story and movement'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section with Video Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-900/80 to-red-900/80 z-10"></div>
        
        {/* Background Video Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600 to-red-700">
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full bg-[url('https://images.pexels.com/photos/3777568/pexels-photo-3777568.jpeg')] bg-cover bg-center"></div>
          </div>
        </div>

        <div className="relative z-20 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-200 to-yellow-200 bg-clip-text text-transparent">
            Bharath Dance Forms
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-orange-100">
            Discover the Rich Cultural Heritage of India Through Dance
          </p>
          <p className="text-lg mb-8 text-orange-200">
            Explore {allDances.length} traditional dance forms from across 28 states and 8 union territories
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/explore"
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors flex items-center justify-center space-x-2"
            >
              <Map size={20} />
              <span>Explore India Map</span>
            </Link>
            <Link
              to="/search"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-colors flex items-center justify-center space-x-2"
            >
              <Search size={20} />
              <span>Search Dance Forms</span>
            </Link>
          </div>
        </div>

        {/* Floating India Map */}
        <div className="absolute bottom-10 right-10 opacity-30 hidden lg:block">
          <div className="w-32 h-40 bg-orange-300 rounded-lg transform rotate-12"></div>
        </div>
      </section>

      {/* Featured Dance Forms */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Featured Classical Dance Forms
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore the eight classical dance forms recognized by the Sangeet Natak Akademi
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredDances.map((dance, index) => (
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
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{dance.name}</h3>
                  <p className="text-orange-600 font-medium mb-2">{dance.origin}</p>
                  <p className="text-gray-600 text-sm">{dance.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-red-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              India's Dance Heritage by Numbers
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2">{classicalDances.length}</div>
              <div className="text-orange-200">Classical Forms</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">{folkDances.length}</div>
              <div className="text-orange-200">Folk Traditions</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">{tribalDances.length}</div>
              <div className="text-orange-200">Tribal Dances</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">{devotionalDances.length}</div>
              <div className="text-orange-200">Devotional Forms</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Explore by Category
            </h2>
            <p className="text-xl text-gray-600">
              Discover the diversity of Indian dance traditions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                category: 'classical',
                title: 'Classical',
                count: classicalDances.length,
                description: 'Ancient temple traditions with codified techniques',
                color: 'purple'
              },
              {
                category: 'folk',
                title: 'Folk',
                count: folkDances.length,
                description: 'Regional celebrations and community traditions',
                color: 'green'
              },
              {
                category: 'tribal',
                title: 'Tribal',
                count: tribalDances.length,
                description: 'Indigenous communities preserving ancient customs',
                color: 'blue'
              },
              {
                category: 'devotional',
                title: 'Devotional',
                count: devotionalDances.length,
                description: 'Spiritual expressions and religious ceremonies',
                color: 'yellow'
              }
            ].map((cat, index) => (
              <Link
                key={index}
                to={`/search?category=${cat.category}`}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow group"
              >
                <div className={`w-12 h-12 bg-${cat.color}-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Star className={`text-${cat.color}-600`} size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{cat.title}</h3>
                <div className="text-2xl font-bold text-orange-600 mb-2">{cat.count}</div>
                <p className="text-gray-600 text-sm">{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;