import React, { useState, useMemo } from 'react';
import { Search, FileText, Download, Filter } from 'lucide-react';
import { documentTypes } from '../data/coursesData';

const DocumentLibrary = ({ modules }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedModule, setSelectedModule] = useState('all');

  // Flatten all documents from all modules
  const allDocuments = useMemo(() => {
    return modules.flatMap(module =>
      module.documents.map(doc => ({
        ...doc,
        moduleId: module.id,
        moduleTitle: module.title
      }))
    );
  }, [modules]);

  // Filter documents
  const filteredDocuments = useMemo(() => {
    return allDocuments.filter(doc => {
      const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = selectedType === 'all' || doc.type === selectedType;
      const matchesModule = selectedModule === 'all' || doc.moduleId === parseInt(selectedModule);
      return matchesSearch && matchesType && matchesModule;
    });
  }, [allDocuments, searchTerm, selectedType, selectedModule]);

  // Group documents by type for stats
  const documentStats = useMemo(() => {
    const stats = {};
    Object.keys(documentTypes).forEach(type => {
      stats[type] = allDocuments.filter(doc => doc.type === type).length;
    });
    return stats;
  }, [allDocuments]);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Dokumentbibliotek</h2>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {Object.entries(documentTypes).map(([type, config]) => (
          <div key={type} className="p-4 bg-gray-50 rounded-lg text-center">
            <div className="text-2xl font-bold text-gray-700">{documentStats[type]}</div>
            <div className="text-sm text-gray-600">{config.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {/* Search */}
        <div className="md:col-span-1">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Search className="inline w-4 h-4 mr-1" />
            Sök dokument
          </label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Sök efter dokumentnamn..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        {/* Type filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Filter className="inline w-4 h-4 mr-1" />
            Dokumenttyp
          </label>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">Alla typer</option>
            {Object.entries(documentTypes).map(([type, config]) => (
              <option key={type} value={type}>{config.label}</option>
            ))}
          </select>
        </div>

        {/* Module filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <Filter className="inline w-4 h-4 mr-1" />
            Modul
          </label>
          <select
            value={selectedModule}
            onChange={(e) => setSelectedModule(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="all">Alla moduler</option>
            {modules.map(module => (
              <option key={module.id} value={module.id}>
                Modul {module.id}: {module.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results count */}
      <div className="mb-4 text-sm text-gray-600">
        Visar {filteredDocuments.length} av {allDocuments.length} dokument
      </div>

      {/* Document list */}
      <div className="space-y-2">
        {filteredDocuments.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p>Inga dokument hittades</p>
          </div>
        ) : (
          filteredDocuments.map(doc => (
            <div
              key={`${doc.moduleId}-${doc.id}`}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-4 flex-1">
                <FileText className="w-6 h-6 text-gray-400" />
                <div className="flex-1">
                  <div className="font-medium text-gray-800">{doc.name}</div>
                  <div className="text-sm text-gray-500">
                    {doc.moduleTitle} • {doc.size}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${documentTypes[doc.type]?.color}`}>
                  {documentTypes[doc.type]?.label}
                </span>
                <button
                  onClick={() => window.open(doc.url, '_blank')}
                  className="p-2 text-gray-400 hover:text-primary-500 hover:bg-primary-50 rounded transition-colors"
                  title="Ladda ner dokument"
                >
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DocumentLibrary;
