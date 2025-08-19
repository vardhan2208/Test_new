import React from 'react';
import { Heart, Users, Globe, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Bharath Dance Forms
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Preserving and celebrating India's rich cultural heritage through the art of dance
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl text-white p-12 mb-16">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-xl mb-8 text-orange-100">
              To create a comprehensive digital platform that showcases India's diverse dance traditions, 
              making them accessible to enthusiasts worldwide while preserving our cultural heritage for future generations.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="text-white" size={32} />
                </div>
                <h3 className="font-semibold mb-2">Preserve Heritage</h3>
                <p className="text-orange-100 text-sm">
                  Documenting and preserving traditional dance forms
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-white" size={32} />
                </div>
                <h3 className="font-semibold mb-2">Connect Communities</h3>
                <p className="text-orange-100 text-sm">
                  Bringing together dance enthusiasts globally
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="text-white" size={32} />
                </div>
                <h3 className="font-semibold mb-2">Global Reach</h3>
                <p className="text-orange-100 text-sm">
                  Making Indian dance accessible worldwide
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">What We Offer</h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="text-orange-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Comprehensive Database</h3>
                  <p className="text-gray-600">
                    Detailed information about classical and folk dance forms from every state of India
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Globe className="text-orange-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Interactive Map</h3>
                  <p className="text-gray-600">
                    Explore dance forms geographically through our interactive India map
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="text-orange-600" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Learning Resources</h3>
                  <p className="text-gray-600">
                    Step-by-step guides, videos, and cultural context for each dance form
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Platform Statistics</h3>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">28</div>
                <div className="text-gray-600">States Covered</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">100+</div>
                <div className="text-gray-600">Dance Forms</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">8</div>
                <div className="text-gray-600">Classical Forms</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">90+</div>
                <div className="text-gray-600">Folk Traditions</div>
              </div>
            </div>
          </div>
        </div>

        {/* Cultural Significance */}
        <div className="bg-white rounded-xl shadow-lg p-12">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Cultural Significance of Indian Dance
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Indian classical dance forms are not merely entertainment; they are profound expressions of 
              spiritual devotion, storytelling, and cultural identity. Each dance form carries centuries 
              of tradition, embodying the philosophy, mythology, and aesthetic principles of ancient India.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              From the temple courts of South India where Bharatanatyam flourished to the royal courts 
              of North India where Kathak evolved, these dance forms have been living repositories of 
              our cultural heritage. They combine elements of music, drama, poetry, and sculpture to 
              create a complete artistic experience.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Through this platform, we aim to ensure that these timeless art forms continue to thrive 
              and inspire future generations, bridging the gap between traditional wisdom and modern accessibility.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;