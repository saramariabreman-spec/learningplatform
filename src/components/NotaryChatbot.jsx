import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, Send, Scale, CheckSquare, Square, AlertCircle, Info } from 'lucide-react';
import { legislationData, legislationCategories } from '../data/legislationData';

function NotaryChatbot() {
  const [selectedLaws, setSelectedLaws] = useState([]);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lawContents, setLawContents] = useState({});
  const [filterCategory, setFilterCategory] = useState('all');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Add welcome message on mount
    setMessages([{
      role: 'assistant',
      content: 'Välkommen till Notariechatboten! Jag är här för att hjälpa dig med frågor om svensk lagstiftning. Välj först vilka lagar jag ska ha tillgång till genom att markera dem till vänster, och ställ sedan dina frågor. Jag kommer endast att svara baserat på den information som finns i de valda lagtexterna från Riksdagen.',
      timestamp: new Date()
    }]);
  }, []);

  const toggleLawSelection = (lawId) => {
    setSelectedLaws(prev => {
      if (prev.includes(lawId)) {
        return prev.filter(id => id !== lawId);
      } else {
        return [...prev, lawId];
      }
    });
  };

  const fetchLawContent = async (law) => {
    try {
      const response = await fetch(law.url);
      const html = await response.text();

      // Extract text content from the law page
      // This is a simplified extraction - in production, you'd need more sophisticated parsing
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');

      // Try to extract the law text from the main content area
      const mainContent = doc.querySelector('.dokument-info-container, .dokument-text, main');
      const textContent = mainContent ? mainContent.textContent : '';

      return textContent.trim();
    } catch (error) {
      console.error('Error fetching law content:', error);
      return null;
    }
  };

  const searchInLaws = async (query) => {
    const results = [];
    const queryLower = query.toLowerCase();
    const keywords = queryLower.split(' ').filter(word => word.length > 3);

    for (const lawId of selectedLaws) {
      const law = legislationData.find(l => l.id === lawId);
      if (!law) continue;

      let content = lawContents[lawId];

      // If content not cached, fetch it
      if (!content) {
        content = await fetchLawContent(law);
        if (content) {
          setLawContents(prev => ({ ...prev, [lawId]: content }));
        }
      }

      if (content) {
        const contentLower = content.toLowerCase();

        // Simple relevance scoring based on keyword matches
        let relevanceScore = 0;
        const matchedSections = [];

        // Split content into paragraphs
        const paragraphs = content.split('\n').filter(p => p.trim().length > 50);

        for (const paragraph of paragraphs) {
          const paragraphLower = paragraph.toLowerCase();
          let paragraphScore = 0;

          for (const keyword of keywords) {
            if (paragraphLower.includes(keyword)) {
              paragraphScore += 1;
            }
          }

          if (paragraphScore > 0) {
            matchedSections.push({
              text: paragraph.trim(),
              score: paragraphScore
            });
            relevanceScore += paragraphScore;
          }
        }

        if (matchedSections.length > 0) {
          // Sort by score and take top sections
          matchedSections.sort((a, b) => b.score - a.score);
          results.push({
            law: law,
            sections: matchedSections.slice(0, 3),
            relevanceScore: relevanceScore
          });
        }
      }
    }

    return results.sort((a, b) => b.relevanceScore - a.relevanceScore);
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || selectedLaws.length === 0) return;

    const userMessage = {
      role: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Search for relevant content in selected laws
      const searchResults = await searchInLaws(inputMessage);

      let responseContent = '';

      if (searchResults.length === 0) {
        responseContent = 'Jag kunde inte hitta någon relevant information i de valda lagtexterna som direkt besvarar din fråga. Försök omformulera din fråga eller kontrollera att du har valt rätt lagstiftningar.';
      } else {
        responseContent = 'Baserat på de lagstiftningar jag har tillgång till kan jag ge följande information:\n\n';

        for (const result of searchResults) {
          responseContent += `**${result.law.name}:**\n\n`;

          for (const section of result.sections) {
            // Take first 500 characters of each relevant section
            const excerpt = section.text.length > 500
              ? section.text.substring(0, 500) + '...'
              : section.text;
            responseContent += `${excerpt}\n\n`;
          }

          responseContent += `[Läs hela lagen här](${result.law.url})\n\n`;
        }

        responseContent += '\n*OBS: Detta är ett utdrag från lagtexten. För fullständig information och juridisk rådgivning, vänligen läs hela lagen eller konsultera en jurist.*';
      }

      const assistantMessage = {
        role: 'assistant',
        content: responseContent,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Error processing message:', error);
      const errorMessage = {
        role: 'assistant',
        content: 'Ursäkta, ett fel uppstod när jag försökte bearbeta din fråga. Vänligen försök igen.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const filteredLegislation = filterCategory === 'all'
    ? legislationData
    : legislationData.filter(law => law.category === filterCategory);

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden h-[calc(100vh-12rem)]">
      <div className="grid grid-cols-1 lg:grid-cols-3 h-full">
        {/* Left Panel - Law Selection */}
        <div className="lg:col-span-1 border-r border-gray-200 flex flex-col">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-4">
            <div className="flex items-center gap-2 mb-2">
              <Scale className="w-6 h-6" />
              <h2 className="text-xl font-bold">Välj lagstiftningar</h2>
            </div>
            <p className="text-sm text-blue-100">
              {selectedLaws.length} av {legislationData.length} lagar valda
            </p>
          </div>

          {/* Category Filter */}
          <div className="p-4 border-b border-gray-200">
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {legislationCategories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Law List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filteredLegislation.map(law => (
              <div
                key={law.id}
                onClick={() => toggleLawSelection(law.id)}
                className={`p-3 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedLaws.includes(law.id)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="pt-1">
                    {selectedLaws.includes(law.id) ? (
                      <CheckSquare className="w-5 h-5 text-blue-600" />
                    ) : (
                      <Square className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm text-gray-800">
                      {law.shortName}
                    </h3>
                    <p className="text-xs text-gray-600 mt-1">
                      {law.description}
                    </p>
                    <span className="inline-block mt-2 text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded">
                      {law.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel - Chat Interface */}
        <div className="lg:col-span-2 flex flex-col">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-4">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-6 h-6" />
              <div>
                <h2 className="text-xl font-bold">Juridisk Assistent</h2>
                <p className="text-sm text-indigo-100">
                  Ställ frågor om de valda lagstiftningarna
                </p>
              </div>
            </div>
          </div>

          {/* Info Banner */}
          {selectedLaws.length === 0 && (
            <div className="bg-amber-50 border-l-4 border-amber-400 p-4 m-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-amber-800">Välj minst en lagstiftning</h3>
                  <p className="text-sm text-amber-700 mt-1">
                    För att kunna ställa frågor behöver du först välja vilka lagar chatboten ska ha tillgång till.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-4 ${
                    message.role === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white border border-gray-200 text-gray-800'
                  }`}
                >
                  <div className="whitespace-pre-wrap break-words">
                    {message.content.split('\n').map((line, i) => {
                      // Handle markdown-style bold
                      if (line.startsWith('**') && line.includes(':**')) {
                        return (
                          <p key={i} className="font-bold mb-2">
                            {line.replace(/\*\*/g, '')}
                          </p>
                        );
                      }
                      // Handle links
                      if (line.includes('[') && line.includes(']')) {
                        const linkMatch = line.match(/\[([^\]]+)\]\(([^)]+)\)/);
                        if (linkMatch) {
                          return (
                            <p key={i} className="mb-2">
                              <a
                                href={linkMatch[2]}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-blue-600 hover:underline"
                              >
                                {linkMatch[1]}
                              </a>
                            </p>
                          );
                        }
                      }
                      // Handle italic
                      if (line.startsWith('*') && !line.startsWith('**')) {
                        return (
                          <p key={i} className="text-sm italic text-gray-600 mt-2">
                            {line.replace(/\*/g, '')}
                          </p>
                        );
                      }
                      return <p key={i} className="mb-2">{line}</p>;
                    })}
                  </div>
                  <div className={`text-xs mt-2 ${
                    message.role === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString('sv-SE', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                    <span className="text-gray-600">Analyserar lagtexter...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-4 bg-white">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={
                  selectedLaws.length > 0
                    ? 'Ställ din juridiska fråga här...'
                    : 'Välj först lagstiftningar till vänster...'
                }
                disabled={selectedLaws.length === 0 || isLoading}
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
              <button
                onClick={handleSendMessage}
                disabled={selectedLaws.length === 0 || isLoading || !inputMessage.trim()}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
              >
                <Send className="w-5 h-5" />
                <span className="hidden sm:inline">Skicka</span>
              </button>
            </div>

            {/* Info Box */}
            <div className="mt-3 flex items-start gap-2 text-xs text-gray-600 bg-blue-50 p-3 rounded-lg">
              <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
              <p>
                Denna chatbot hämtar information direkt från Riksdagens webbplats och svarar endast baserat på innehållet i de lagtexter du har valt. Svaren är automatiskt genererade och bör inte ersätta professionell juridisk rådgivning.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NotaryChatbot;
