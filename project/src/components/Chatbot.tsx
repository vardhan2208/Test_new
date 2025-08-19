import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';
import { getAllDances, searchDances, statesData } from '../data/danceData';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "Hello! I'm here to help you explore Indian dance forms. Ask me about specific dances, states, or dance categories!",
      isBot: true,
    },
  ]);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage = { text: inputText, isBot: false };
    setMessages(prev => [...prev, userMessage]);

    // Enhanced bot responses
    setTimeout(() => {
      let botResponse = "I'd be happy to help you learn more about Indian dance forms!";
      
      const input = inputText.toLowerCase();
      const allDances = getAllDances();
      
      // Search for specific dance forms
      const foundDances = searchDances(inputText);
      if (foundDances.length > 0 && foundDances.length <= 3) {
        const danceNames = foundDances.map(d => d.name).join(', ');
        botResponse = `I found these dance forms: ${danceNames}. ${foundDances[0].description}`;
      } else if (foundDances.length > 3) {
        botResponse = `I found ${foundDances.length} dance forms matching your search. You can use our search page to explore them all!`;
      }
      
      // State-specific queries
      else if (input.includes('state') || input.includes('from')) {
        const stateNames = Object.values(statesData).map(s => s.name.toLowerCase());
        const mentionedState = stateNames.find(state => input.includes(state));
        if (mentionedState) {
          const stateData = Object.values(statesData).find(s => s.name.toLowerCase() === mentionedState);
          if (stateData) {
            botResponse = `${stateData.name} has ${stateData.dances.length} dance forms including ${stateData.dances.slice(0, 3).map(d => d.name).join(', ')}. ${stateData.description}`;
          }
        } else {
          botResponse = "India has 28 states and 8 union territories, each with unique dance traditions. You can explore them on our interactive map!";
        }
      }
      
      // Category queries
      else if (input.includes('classical')) {
        const classicalDances = allDances.filter(d => d.category === 'classical');
        botResponse = `India has ${classicalDances.length} classical dance forms including Bharatanatyam, Kathak, Odissi, Kuchipudi, Manipuri, Mohiniyattam, Kathakali, and Sattriya.`;
      } else if (input.includes('folk')) {
        const folkDances = allDances.filter(d => d.category === 'folk');
        botResponse = `There are ${folkDances.length} folk dance forms in our database, including popular ones like Bhangra, Garba, Ghoomar, and many more regional varieties.`;
      } else if (input.includes('tribal')) {
        const tribalDances = allDances.filter(d => d.category === 'tribal');
        botResponse = `We have ${tribalDances.length} tribal dance forms representing indigenous communities across India, each preserving unique cultural traditions.`;
      }
      
      // Specific dance queries
      else if (input.includes('bharatanatyam')) {
        botResponse = "Bharatanatyam is one of India's oldest classical dance forms from Tamil Nadu, known for its precise geometric movements and spiritual expressions.";
      } else if (input.includes('kathak')) {
        botResponse = "Kathak from North India is famous for its intricate footwork, spins (pirouettes), and storytelling through dance.";
      } else if (input.includes('odissi')) {
        botResponse = "Odissi from Odisha is inspired by temple sculptures and known for its fluid, graceful movements and devotional themes.";
      } else if (input.includes('bhangra')) {
        botResponse = "Bhangra is Punjab's energetic harvest dance, now popular worldwide for its vibrant movements and celebratory spirit.";
      } else if (input.includes('garba')) {
        botResponse = "Garba is Gujarat's traditional circular dance performed during Navratri, celebrating devotion to Goddess Durga.";
      }
      
      // General queries
      else if (input.includes('how many') || input.includes('total')) {
        botResponse = `Our database contains ${allDances.length} dance forms from across India, covering classical, folk, tribal, and devotional categories.`;
      } else if (input.includes('search') || input.includes('find')) {
        botResponse = "You can use our search feature to find specific dance forms by name, state, or category. Try the search page for detailed filtering options!";
      } else if (input.includes('map') || input.includes('explore')) {
        botResponse = "Our interactive map lets you explore dance forms by clicking on different states. Each state has its unique dance traditions!";
      }

      setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
    }, 1000);

    setInputText('');
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-4 right-4 bg-orange-600 text-white p-3 rounded-full shadow-lg hover:bg-orange-700 transition-colors z-50 ${
          isOpen ? 'hidden' : 'block'
        }`}
      >
        <MessageCircle size={24} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 w-80 h-96 bg-white rounded-lg shadow-xl z-50 flex flex-col">
          {/* Header */}
          <div className="bg-orange-600 text-white p-4 rounded-t-lg flex justify-between items-center">
            <h3 className="font-semibold">Dance Guide Assistant</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-orange-200"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-xs p-3 rounded-lg ${
                    message.isBot
                      ? 'bg-gray-100 text-gray-800'
                      : 'bg-orange-600 text-white'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about dance forms..."
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button
                onClick={handleSend}
                className="bg-orange-600 text-white p-2 rounded-lg hover:bg-orange-700 transition-colors"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;