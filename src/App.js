import React, { useState } from 'react';

function App() {
  // Channel data array as specified in requirements
  const channels = [
    { id: "abc", name: "ABC TV" },
    { id: "bbc", name: "BBC News" },
    { id: "sports1", name: "Sports 1" }
  ];

  // State to track the currently selected channel
  const [selectedChannel, setSelectedChannel] = useState(channels[0]);

  // Handle channel selection from dropdown
  const handleChannelChange = (event) => {
    const channelId = event.target.value;
    const channel = channels.find(ch => ch.id === channelId);
    setSelectedChannel(channel);
  };

  // Generate the tv.garden embed URL
  const getEmbedUrl = (channelId) => {
    return `https://tv.garden/embed/channel/${channelId}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            📺 Live TV Streaming
          </h1>
          <p className="text-xl text-blue-200">
            Watch your favorite live TV channels online
          </p>
        </div>

        {/* Channel Selector */}
        <div className="max-w-md mx-auto mb-8">
          <label className="block text-white text-lg font-semibold mb-2">
            Select Channel:
          </label>
          <select
            value={selectedChannel.id}
            onChange={handleChannelChange}
            className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-800 font-medium"
          >
            {channels.map((channel) => (
              <option key={channel.id} value={channel.id}>
                {channel.name}
              </option>
            ))}
          </select>
        </div>

        {/* Video Player Container */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
            <div className="bg-gray-800 px-6 py-4">
              <h2 className="text-xl font-bold text-white flex items-center">
                <span className="w-3 h-3 bg-red-500 rounded-full mr-2 animate-pulse"></span>
                Now Playing: {selectedChannel.name}
              </h2>
            </div>
            
            <div className="relative" style={{ paddingBottom: '56.25%', height: 0 }}>
              <iframe
                src={getEmbedUrl(selectedChannel.id)}
                title={`${selectedChannel.name} Live Stream`}
                className="absolute top-0 left-0 w-full h-full border-0"
                allowFullScreen
                allow="autoplay; encrypted-media; picture-in-picture"
              />
            </div>
          </div>

          {/* Channel Info */}
          <div className="mt-6 bg-black bg-opacity-50 backdrop-blur-sm rounded-lg p-6">
            <div className="flex items-center justify-between text-white">
              <div>
                <h3 className="text-lg font-semibold">{selectedChannel.name}</h3>
                <p className="text-blue-200">Live Television Stream</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-red-400 font-medium">LIVE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Available Channels */}
        <div className="max-w-4xl mx-auto mt-8">
          <h3 className="text-2xl font-bold text-white mb-4 text-center">
            Available Channels
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {channels.map((channel) => (
              <div
                key={channel.id}
                className={`p-4 rounded-lg cursor-pointer transition-all duration-200 ${
                  selectedChannel.id === channel.id
                    ? 'bg-blue-600 shadow-lg transform scale-105'
                    : 'bg-black bg-opacity-30 hover:bg-opacity-50'
                }`}
                onClick={() => setSelectedChannel(channel)}
              >
                <div className="text-center">
                  <div className="text-2xl mb-2">📺</div>
                  <h4 className="text-white font-semibold">{channel.name}</h4>
                  {selectedChannel.id === channel.id && (
                    <p className="text-blue-200 text-sm mt-1">Now Playing</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-blue-200">
          <p>Powered by tv.garden • Live TV Streaming Platform</p>
        </div>
      </div>
    </div>
  );
}

export default App;