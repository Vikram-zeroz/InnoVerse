import React, { useState } from 'react';
import { Send, Bot, User, MessageCircle, Zap, HelpCircle } from 'lucide-react';

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hello! I'm your AI assistant for civic issues. I can help you understand the reporting process, provide guidance on issue categories, and answer questions about your community services. How can I assist you today?",
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickActions = [
    { text: "How do I report a pothole?", icon: HelpCircle },
    { text: "What's the difference between priority levels?", icon: MessageCircle },
    { text: "How long does it take to resolve issues?", icon: Zap },
    { text: "Who should I contact for emergencies?", icon: Bot },
  ];

  const handleSendMessage = async (messageText?: string) => {
    const textToSend = messageText || inputMessage.trim();
    if (!textToSend) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      type: 'user' as const,
      content: textToSend,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot' as const,
        content: getBotResponse(textToSend),
        timestamp: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('pothole')) {
      return "To report a pothole: 1) Go to the 'Report Issue' page, 2) Select 'Infrastructure' category, 3) Provide the exact location with street address, 4) Upload clear photos showing the pothole size, 5) Set priority to 'High' if it's causing safety issues. Include details about traffic impact and how long it's been there.";
    } else if (message.includes('priority')) {
      return "Priority levels help authorities respond appropriately: **High Priority** (Emergency/Safety hazards) - Response within 24-48 hours. **Medium Priority** (Infrastructure issues) - Response within 3-7 days. **Low Priority** (Cosmetic/General maintenance) - Response within 1-2 weeks. Choose based on safety impact and urgency.";
    } else if (message.includes('resolve') || message.includes('time')) {
      return "Resolution times vary by issue type: Emergency issues (gas leaks, blocked roads) are addressed immediately. Infrastructure problems typically take 1-2 weeks. Routine maintenance can take 2-4 weeks. You'll receive email updates throughout the process with status changes.";
    } else if (message.includes('emergency') || message.includes('contact')) {
      return "For true emergencies (fire, medical, crime), always call 911 first. For urgent civic issues like gas leaks or dangerous road conditions, report through our platform with 'High' priority and also contact your local emergency services. Non-emergency civic issues can be reported normally through the platform.";
    } else if (message.includes('hello') || message.includes('hi')) {
      return "Hello! I'm here to help you navigate the civic issue reporting process. I can guide you through reporting procedures, explain priority levels, help categorize issues, and provide information about response times. What would you like to know?";
    } else {
      return "I understand you're asking about civic issues. I can help with: reporting procedures, issue categorization, priority levels, expected response times, contact information, and general guidance. Could you be more specific about what you'd like to know? You can also try one of the quick action buttons below.";
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-4">
          <div className="flex items-center">
            <div className="bg-white p-2 rounded-full mr-3">
              <Bot className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">AI Assistant</h1>
              <p className="text-purple-100 text-sm">Get instant help with civic issue reporting</p>
            </div>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="h-96 overflow-y-auto p-6 bg-gray-50">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-2 max-w-xs lg:max-w-md ${
                  message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                    message.type === 'user' 
                      ? 'bg-blue-600' 
                      : 'bg-purple-600'
                  }`}>
                    {message.type === 'user' ? (
                      <User className="h-4 w-4 text-white" />
                    ) : (
                      <Bot className="h-4 w-4 text-white" />
                    )}
                  </div>
                  <div className={`rounded-lg px-4 py-2 ${
                    message.type === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-800 shadow-md'
                  }`}>
                    <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    <p className={`text-xs mt-1 ${
                      message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {message.timestamp}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center">
                    <Bot className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-white rounded-lg px-4 py-2 shadow-md">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-6 py-4 bg-white border-t border-gray-200">
          <p className="text-sm text-gray-600 mb-3">Quick questions:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={() => handleSendMessage(action.text)}
                  className="flex items-center p-2 text-left text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                >
                  <Icon className="h-4 w-4 mr-2 text-purple-600" />
                  {action.text}
                </button>
              );
            })}
          </div>
        </div>

        {/* Input Area */}
        <div className="px-6 py-4 bg-white border-t border-gray-200">
          <div className="flex space-x-4">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about reporting civic issues..."
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-colors"
              disabled={isTyping}
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputMessage.trim() || isTyping}
              className="px-6 py-2 bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white rounded-lg transition-colors duration-200 flex items-center"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            This is a demo AI assistant. For actual emergencies, please call 911 or contact your local authorities directly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIChat;