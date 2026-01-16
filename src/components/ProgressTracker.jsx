import React from 'react';
import { CheckCircle2, Circle, Clock } from 'lucide-react';

const ProgressTracker = ({ modules, moduleProgress, onModuleClick, currentModuleId }) => {
  const completedCount = Object.values(moduleProgress).filter(status => status === 'completed').length;
  const inProgressCount = Object.values(moduleProgress).filter(status => status === 'in_progress').length;
  const progressPercentage = (completedCount / modules.length) * 100;

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Din Lärresa</h2>

      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>{completedCount} av {modules.length} moduler slutförda</span>
          <span>{Math.round(progressPercentage)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center p-3 bg-green-50 rounded-lg">
          <div className="text-2xl font-bold text-green-600">{completedCount}</div>
          <div className="text-sm text-gray-600">Slutförda</div>
        </div>
        <div className="text-center p-3 bg-blue-50 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{inProgressCount}</div>
          <div className="text-sm text-gray-600">Pågående</div>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <div className="text-2xl font-bold text-gray-600">{modules.length - completedCount - inProgressCount}</div>
          <div className="text-sm text-gray-600">Ej påbörjade</div>
        </div>
      </div>

      {/* Module List */}
      <div className="space-y-2">
        {modules.map((module, index) => {
          const status = moduleProgress[module.id] || 'not_started';
          const isCurrent = currentModuleId === module.id;

          return (
            <div
              key={module.id}
              onClick={() => onModuleClick(module.id)}
              className={`flex items-center p-3 rounded-lg cursor-pointer transition-all ${
                isCurrent
                  ? 'bg-primary-50 border-2 border-primary-500'
                  : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
              }`}
            >
              <div className="mr-3">
                {status === 'completed' ? (
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                ) : status === 'in_progress' ? (
                  <Clock className="w-6 h-6 text-blue-500" />
                ) : (
                  <Circle className="w-6 h-6 text-gray-300" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-700">Modul {index + 1}</span>
                  {isCurrent && (
                    <span className="px-2 py-0.5 bg-primary-500 text-white text-xs rounded-full">
                      Aktuell
                    </span>
                  )}
                </div>
                <div className="text-sm text-gray-600">{module.title}</div>
              </div>
              <div className="text-sm text-gray-500">{module.duration}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressTracker;
