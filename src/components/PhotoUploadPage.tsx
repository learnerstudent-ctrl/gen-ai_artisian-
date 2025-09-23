import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';

const PhotoUploadPage: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [projectDetails, setProjectDetails] = useState({
    title: '',
    description: '',
    category: '',
    materials: '',
    dimensions: '',
    price: ''
  });
  const [artisanHistory, setArtisanHistory] = useState({
    experience: '',
    specialization: '',
    story: '',
    achievements: ''
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProjectDetailsChange = (field: string, value: string) => {
    setProjectDetails(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArtisanHistoryChange = (field: string, value: string) => {
    setArtisanHistory(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    // Handle form submission logic here
    console.log('Project Details:', projectDetails);
    console.log('Artisan History:', artisanHistory);
    console.log('Selected Image:', selectedImage);
  };

  return (
    <div className="bg-gradient-to-br from-background-light via-cyan-900/30 to-blue-900/20 dark:from-background-dark dark:via-cyan-900/20 dark:to-blue-900/10 font-display text-white min-h-screen relative overflow-hidden">
      {/* Enhanced Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Main floating orbs */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-cyan-400/15 rounded-full blur-2xl animate-pulse"></div>

        {/* Additional neon effects */}
        <div className="absolute top-1/4 right-1/4 w-16 h-16 bg-cyan-400/12 rounded-full blur-xl animate-morph"></div>
        <div className="absolute bottom-1/4 left-1/4 w-20 h-20 bg-blue-400/8 rounded-full blur-2xl animate-float" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-3/4 right-1/6 w-12 h-12 bg-cyan-400/10 rounded-full blur-xl animate-pulse" style={{animationDelay: '1.5s'}}></div>

        {/* Neon grid lines */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent"></div>
          <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-blue-400 to-transparent"></div>
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"></div>
          <div className="absolute bottom-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent"></div>
        </div>

        {/* Dynamic geometric shapes */}
        <div className="absolute top-1/6 left-2/3 w-2 h-8 bg-gradient-to-b from-cyan-400/20 to-transparent rotate-45 animate-float" style={{animationDelay: '2.5s'}}></div>
        <div className="absolute bottom-1/6 right-1/3 w-6 h-1 bg-gradient-to-r from-blue-400/25 to-transparent animate-shimmer"></div>
        <div className="absolute top-2/3 left-1/6 w-3 h-3 bg-gradient-to-br from-cyan-400/15 to-blue-400/15 rotate-12 animate-morph" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="relative flex h-auto min-h-screen w-full flex-col justify-between z-10">
        <div className="flex-grow">
          <header className="sticky top-0 z-20 glass border-b border-cyan-400/20 backdrop-blur-md">
            <div className="flex items-center p-6">
              <Link to="/" className="group p-2 -m-2 rounded-full hover:bg-cyan-400/10 transition-all transform hover:scale-110">
                <span className="material-symbols-outlined text-xl text-cyan-400 group-hover:animate-pulse">arrow_back</span>
              </Link>
              <h1 className="flex-1 text-center text-2xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] dark:text-cyan-300 dark:drop-shadow-[0_0_10px_rgba(34,211,238,0.9)] animate-glow">
                Photo Upload & Artisan Profile
              </h1>
              <div className="w-8"></div>
            </div>
          </header>

          <main className="p-6 space-y-8 animate-fade-in">
            {/* Photo Upload Section */}
            <section className="animate-slide-up">
              <h2 className="mb-6 text-2xl font-bold text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.9)] dark:text-cyan-300 dark:drop-shadow-[0_0_15px_rgba(34,211,238,1)]">
                Upload Your Photo
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Upload Area */}
                <div className="space-y-4">
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="relative group cursor-pointer"
                  >
                    <div className="aspect-square w-full rounded-2xl glass border-2 border-dashed border-cyan-400/40 hover:border-cyan-400/80 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-400/20 flex items-center justify-center bg-gradient-to-br from-cyan-400/5 to-blue-400/5">
                      {selectedImage ? (
                        <img
                          src={selectedImage}
                          alt="Uploaded"
                          className="w-full h-full object-cover rounded-2xl"
                        />
                      ) : (
                        <div className="text-center">
                          <span className="material-symbols-outlined text-6xl text-cyan-400/60 group-hover:text-cyan-400 group-hover:animate-bounce">add_photo_alternate</span>
                          <p className="mt-4 text-cyan-400/80 group-hover:text-cyan-400">Click to upload photo</p>
                        </div>
                      )}
                    </div>
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/10 to-blue-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <button className="w-full py-3 px-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-cyan-400/30">
                    Choose Different Photo
                  </button>
                </div>

                {/* Photo Preview & Info */}
                <div className="space-y-4">
                  <div className="glass rounded-2xl p-6 border border-cyan-400/20">
                    <h3 className="text-lg font-semibold text-cyan-400 mb-4 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] dark:text-cyan-300 dark:drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">Photo Information</h3>
                    {selectedImage ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-purple-400">Status:</span>
                          <span className="text-green-400 font-semibold">✓ Uploaded Successfully</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-purple-400">Size:</span>
                          <span className="text-cyan-400">Ready for processing</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-purple-400">Quality:</span>
                          <span className="text-green-400">High Resolution</span>
                        </div>
                      </div>
                    ) : (
                      <p className="text-cyan-400/60">No photo uploaded yet</p>
                    )}
                  </div>

                  <div className="glass rounded-2xl p-6 border border-purple-400/20">
                    <h3 className="text-lg font-semibold text-blue-400 mb-4 drop-shadow-[0_0_10px_rgba(59,130,246,0.8)] dark:text-blue-300 dark:drop-shadow-[0_0_10px_rgba(59,130,246,0.9)]">AI Enhancement</h3>
                    <div className="space-y-3">
                      <div className="flex items-center">
                        <span className="material-symbols-outlined text-cyan-400 mr-2">auto_awesome</span>
                        <span className="text-sm text-cyan-400">Background removal</span>
                      </div>
                      <div className="flex items-center">
                        <span className="material-symbols-outlined text-purple-400 mr-2">photo_filter</span>
                        <span className="text-sm text-purple-400">Quality enhancement</span>
                      </div>
                      <div className="flex items-center">
                        <span className="material-symbols-outlined text-pink-400 mr-2">palette</span>
                        <span className="text-sm text-pink-400">Color optimization</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Project Details Section */}
            <section className="animate-slide-up" style={{animationDelay: '0.2s'}}>
              <h2 className="mb-6 text-2xl font-bold text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.9)] dark:text-cyan-300 dark:drop-shadow-[0_0_15px_rgba(34,211,238,1)]">
                Project Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative">
                  <input
                    className="form-input h-16 w-full rounded-2xl glass border border-purple-400/30 p-6 text-lg text-white placeholder-purple-300/50 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300 hover:border-purple-400/50"
                    placeholder="Project Title"
                    value={projectDetails.title}
                    onChange={(e) => handleProjectDetailsChange('title', e.target.value)}
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <span className="material-symbols-outlined text-purple-400/60">edit</span>
                  </div>
                </div>

                <div className="relative">
                  <input
                    className="form-input h-16 w-full rounded-2xl glass border border-purple-400/30 p-6 text-lg text-white placeholder-purple-300/50 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300 hover:border-purple-400/50"
                    placeholder="Category (e.g., Jewelry, Pottery, Textile)"
                    value={projectDetails.category}
                    onChange={(e) => handleProjectDetailsChange('category', e.target.value)}
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <span className="material-symbols-outlined text-purple-400/60">category</span>
                  </div>
                </div>

                <div className="relative">
                  <input
                    className="form-input h-16 w-full rounded-2xl glass border border-purple-400/30 p-6 text-lg text-white placeholder-purple-300/50 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300 hover:border-purple-400/50"
                    placeholder="Materials Used"
                    value={projectDetails.materials}
                    onChange={(e) => handleProjectDetailsChange('materials', e.target.value)}
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <span className="material-symbols-outlined text-purple-400/60">construction</span>
                  </div>
                </div>

                <div className="relative">
                  <input
                    className="form-input h-16 w-full rounded-2xl glass border border-purple-400/30 p-6 text-lg text-white placeholder-purple-300/50 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300 hover:border-purple-400/50"
                    placeholder="Dimensions (e.g., 10x15 cm)"
                    value={projectDetails.dimensions}
                    onChange={(e) => handleProjectDetailsChange('dimensions', e.target.value)}
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <span className="material-symbols-outlined text-purple-400/60">straighten</span>
                  </div>
                </div>

                <div className="relative md:col-span-2">
                  <textarea
                    className="form-textarea min-h-32 w-full resize-none rounded-2xl glass border border-purple-400/30 p-6 text-lg text-white placeholder-purple-300/50 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300 hover:border-purple-400/50"
                    placeholder="Detailed Description"
                    value={projectDetails.description}
                    onChange={(e) => handleProjectDetailsChange('description', e.target.value)}
                  />
                  <div className="absolute right-4 top-6">
                    <span className="material-symbols-outlined text-purple-400/60">description</span>
                  </div>
                </div>

                <div className="relative">
                  <input
                    className="form-input h-16 w-full rounded-2xl glass border border-purple-400/30 p-6 text-lg text-white placeholder-purple-300/50 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/20 focus:outline-none transition-all duration-300 hover:border-purple-400/50"
                    placeholder="Price (USD)"
                    type="number"
                    value={projectDetails.price}
                    onChange={(e) => handleProjectDetailsChange('price', e.target.value)}
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <span className="material-symbols-outlined text-purple-400/60">attach_money</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Artisan History Section */}
            <section className="animate-slide-up" style={{animationDelay: '0.4s'}}>
              <h2 className="mb-6 text-2xl font-bold text-blue-400 drop-shadow-[0_0_15px_rgba(59,130,246,0.9)] dark:text-blue-300 dark:drop-shadow-[0_0_15px_rgba(59,130,246,1)]">
                Artisan History & Background
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative">
                  <input
                    className="form-input h-16 w-full rounded-2xl glass border border-pink-400/30 p-6 text-lg text-white placeholder-pink-300/50 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 focus:outline-none transition-all duration-300 hover:border-pink-400/50"
                    placeholder="Years of Experience"
                    value={artisanHistory.experience}
                    onChange={(e) => handleArtisanHistoryChange('experience', e.target.value)}
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <span className="material-symbols-outlined text-pink-400/60">schedule</span>
                  </div>
                </div>

                <div className="relative">
                  <input
                    className="form-input h-16 w-full rounded-2xl glass border border-pink-400/30 p-6 text-lg text-white placeholder-pink-300/50 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 focus:outline-none transition-all duration-300 hover:border-pink-400/50"
                    placeholder="Specialization"
                    value={artisanHistory.specialization}
                    onChange={(e) => handleArtisanHistoryChange('specialization', e.target.value)}
                  />
                  <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                    <span className="material-symbols-outlined text-pink-400/60">star</span>
                  </div>
                </div>

                <div className="relative md:col-span-2">
                  <textarea
                    className="form-textarea min-h-32 w-full resize-none rounded-2xl glass border border-pink-400/30 p-6 text-lg text-white placeholder-pink-300/50 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 focus:outline-none transition-all duration-300 hover:border-pink-400/50"
                    placeholder="Your Story - Tell us about your journey as an artisan"
                    value={artisanHistory.story}
                    onChange={(e) => handleArtisanHistoryChange('story', e.target.value)}
                  />
                  <div className="absolute right-4 top-6">
                    <span className="material-symbols-outlined text-pink-400/60">auto_stories</span>
                  </div>
                </div>

                <div className="relative md:col-span-2">
                  <textarea
                    className="form-textarea min-h-32 w-full resize-none rounded-2xl glass border border-pink-400/30 p-6 text-lg text-white placeholder-pink-300/50 focus:border-pink-400 focus:ring-2 focus:ring-pink-400/20 focus:outline-none transition-all duration-300 hover:border-pink-400/50"
                    placeholder="Achievements & Recognition (awards, exhibitions, features, etc.)"
                    value={artisanHistory.achievements}
                    onChange={(e) => handleArtisanHistoryChange('achievements', e.target.value)}
                  />
                  <div className="absolute right-4 top-6">
                    <span className="material-symbols-outlined text-pink-400/60">trophy</span>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>

        <div className="sticky bottom-0 z-20 p-6 glass border-t border-cyan-400/20 backdrop-blur-md">
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/storytelling"
              className="group flex-1 flex h-16 items-center justify-center gap-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 px-8 text-lg font-bold text-white transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-400/30 animate-glow"
            >
              <span className="material-symbols-outlined text-2xl group-hover:animate-spin">auto_awesome</span>
              <span className="drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] dark:drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">AI Assist</span>
            </Link>
            <button
              onClick={handleSubmit}
              className="group flex-1 flex h-16 items-center justify-center gap-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-500 px-8 text-lg font-bold text-white transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-400/30 animate-glow"
            >
              <span className="material-symbols-outlined text-2xl group-hover:animate-bounce">cloud_upload</span>
              <span className="drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] dark:drop-shadow-[0_0_10px_rgba(34,211,238,0.9)]">Upload & Process</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PhotoUploadPage;