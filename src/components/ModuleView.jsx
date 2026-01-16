import React from 'react';
import { BookOpen, Clock, Target, FileText, ExternalLink, Download } from 'lucide-react';
import { documentTypes, materialTypes } from '../data/coursesData';

const ModuleView = ({ module, status, onStatusChange }) => {
  if (!module) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <p className="text-gray-500">Välj en modul från läresan för att komma igång</p>
      </div>
    );
  }

  const getStatusButton = () => {
    if (status === 'not_started') {
      return (
        <button
          onClick={() => onStatusChange(module.id, 'in_progress')}
          className="px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors font-semibold"
        >
          Påbörja modul
        </button>
      );
    } else if (status === 'in_progress') {
      return (
        <div className="flex gap-3">
          <button
            onClick={() => onStatusChange(module.id, 'completed')}
            className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-semibold"
          >
            Markera som slutförd
          </button>
          <button
            onClick={() => onStatusChange(module.id, 'not_started')}
            className="px-6 py-3 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
          >
            Återställ
          </button>
        </div>
      );
    } else {
      return (
        <div className="flex items-center gap-3">
          <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg font-semibold flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            Slutförd
          </span>
          <button
            onClick={() => onStatusChange(module.id, 'in_progress')}
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
          >
            Återställ
          </button>
        </div>
      );
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="border-b border-gray-200 pb-6 mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{module.title}</h1>
        <p className="text-gray-600 mb-4">{module.description}</p>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{module.duration}</span>
          </div>
        </div>
      </div>

      {/* Status Actions */}
      <div className="mb-6">
        {getStatusButton()}
      </div>

      {/* Learning Goals */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <Target className="w-5 h-5 text-primary-500" />
          Lärandemål
        </h3>
        <ul className="space-y-2">
          {module.learningGoals.map((goal, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="text-primary-500 mt-1">•</span>
              <span className="text-gray-700">{goal}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Pre-Study Materials */}
      {module.preStudyMaterials && module.preStudyMaterials.length > 0 && (
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary-500" />
            Förstudiematerial
          </h3>
          <div className="grid gap-3">
            {module.preStudyMaterials.map((material) => (
              <a
                key={material.id}
                href={material.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-all group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{materialTypes[material.type]?.icon}</span>
                      <span className="text-sm text-gray-500">{materialTypes[material.type]?.label}</span>
                    </div>
                    <h4 className="font-semibold text-gray-800 group-hover:text-primary-600">
                      {material.title}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">{material.description}</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400 group-hover:text-primary-500 ml-2" />
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Documents */}
      <div>
        <h3 className="text-xl font-semibold text-gray-800 mb-3 flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary-500" />
          Kursmaterial
        </h3>
        <div className="grid gap-2">
          {module.documents.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1">
                <FileText className="w-5 h-5 text-gray-400" />
                <div>
                  <div className="font-medium text-gray-800">{doc.name}</div>
                  <div className="text-sm text-gray-500">{doc.size}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${documentTypes[doc.type]?.color}`}>
                  {documentTypes[doc.type]?.label}
                </span>
                <button
                  onClick={() => window.open(doc.url, '_blank')}
                  className="p-2 text-gray-400 hover:text-primary-500 hover:bg-primary-50 rounded transition-colors"
                  title="Öppna dokument"
                >
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ModuleView;
