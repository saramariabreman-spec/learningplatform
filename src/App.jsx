import React, { useState, useEffect } from 'react';
import { GraduationCap, BookOpen, Library, Scale } from 'lucide-react';
import ProgressTracker from './components/ProgressTracker';
import ModuleView from './components/ModuleView';
import DocumentLibrary from './components/DocumentLibrary';
import NotaryChatbot from './components/NotaryChatbot';
import { coursesData } from './data/coursesData';

function App() {
  const [currentView, setCurrentView] = useState('modules');
  const [currentModuleId, setCurrentModuleId] = useState(1);
  const [moduleProgress, setModuleProgress] = useState({});

  // Load progress from localStorage on mount
  useEffect(() => {
    const savedProgress = localStorage.getItem('learningPlatformProgress');
    if (savedProgress) {
      try {
        setModuleProgress(JSON.parse(savedProgress));
      } catch (error) {
        console.error('Error loading progress:', error);
      }
    }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('learningPlatformProgress', JSON.stringify(moduleProgress));
  }, [moduleProgress]);

  const handleModuleClick = (moduleId) => {
    setCurrentModuleId(moduleId);
    setCurrentView('modules');
  };

  const handleStatusChange = (moduleId, newStatus) => {
    setModuleProgress(prev => ({
      ...prev,
      [moduleId]: newStatus
    }));
  };

  const currentModule = coursesData.find(m => m.id === currentModuleId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-8 h-8 text-primary-500" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Lärplattform</h1>
                <p className="text-sm text-gray-600">Ledarskapsutvecklingsprogram</p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex gap-2">
              <button
                onClick={() => setCurrentView('modules')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentView === 'modules'
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <BookOpen className="w-5 h-5" />
                <span className="hidden md:inline">Moduler</span>
              </button>
              <button
                onClick={() => setCurrentView('library')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentView === 'library'
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Library className="w-5 h-5" />
                <span className="hidden md:inline">Dokumentbibliotek</span>
              </button>
              <button
                onClick={() => setCurrentView('chatbot')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                  currentView === 'chatbot'
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Scale className="w-5 h-5" />
                <span className="hidden md:inline">Notariechatbot</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {currentView === 'chatbot' ? (
          <NotaryChatbot />
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Sidebar - Progress Tracker */}
            <div className="lg:col-span-1">
              <ProgressTracker
                modules={coursesData}
                moduleProgress={moduleProgress}
                onModuleClick={handleModuleClick}
                currentModuleId={currentModuleId}
              />
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-2">
              {currentView === 'modules' ? (
                <ModuleView
                  module={currentModule}
                  status={moduleProgress[currentModuleId] || 'not_started'}
                  onStatusChange={handleStatusChange}
                />
              ) : (
                <DocumentLibrary modules={coursesData} />
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 bg-white border-t border-gray-200">
        <div className="container mx-auto px-4 text-center text-gray-600 text-sm">
          <p>© 2026 Lärplattform - Ledarskapsutvecklingsprogram</p>
          <p className="mt-1">Din progress sparas automatiskt lokalt i din webbläsare</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
