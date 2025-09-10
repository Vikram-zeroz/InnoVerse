import React, { useState } from 'react';
import { Camera, Upload, Scan, AlertCircle, CheckCircle, Clock } from 'lucide-react';

const ImageRecognition: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setAnalysisResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setAnalysisResult({
        category: 'Road Infrastructure',
        confidence: 92,
        issues: ['Pothole detected', 'Road surface damage'],
        severity: 'Medium',
        location: 'Estimated coordinates available'
      });
      setIsAnalyzing(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <Scan className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            AI Image Recognition
          </h1>
          <p className="text-lg text-gray-600">
            Upload an image to automatically detect and categorize civic issues
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
            {selectedImage ? (
              <div className="space-y-4">
                <img
                  src={selectedImage}
                  alt="Selected"
                  className="max-w-full max-h-64 mx-auto rounded-lg shadow-md"
                />
                <div className="flex justify-center space-x-4">
                  <button
                    onClick={analyzeImage}
                    disabled={isAnalyzing}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 flex items-center space-x-2"
                  >
                    {isAnalyzing ? (
                      <>
                        <Clock className="w-4 h-4 animate-spin" />
                        <span>Analyzing...</span>
                      </>
                    ) : (
                      <>
                        <Scan className="w-4 h-4" />
                        <span>Analyze Image</span>
                      </>
                    )}
                  </button>
                  <label className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 cursor-pointer flex items-center space-x-2">
                    <Upload className="w-4 h-4" />
                    <span>Change Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <Camera className="w-16 h-16 text-gray-400 mx-auto" />
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Upload an Image
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Select an image of a civic issue for AI analysis
                  </p>
                  <label className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 cursor-pointer inline-flex items-center space-x-2">
                    <Upload className="w-5 h-5" />
                    <span>Choose Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            )}
          </div>
        </div>

        {analysisResult && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center space-x-2 mb-4">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <h2 className="text-xl font-semibold text-gray-900">Analysis Results</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Category</h3>
                  <p className="text-blue-600 font-semibold">{analysisResult.category}</p>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Confidence Level</h3>
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{ width: `${analysisResult.confidence}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium">{analysisResult.confidence}%</span>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium text-gray-900 mb-1">Severity</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    analysisResult.severity === 'High' ? 'bg-red-100 text-red-800' :
                    analysisResult.severity === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {analysisResult.severity}
                  </span>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Detected Issues</h3>
                <ul className="space-y-1">
                  {analysisResult.issues.map((issue: string, index: number) => (
                    <li key={index} className="flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 text-orange-500" />
                      <span className="text-gray-700">{issue}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-4">
                  <h3 className="font-medium text-gray-900 mb-1">Location Data</h3>
                  <p className="text-gray-600 text-sm">{analysisResult.location}</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-gray-200">
              <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2">
                <CheckCircle className="w-4 h-4" />
                <span>Use This Analysis for Report</span>
              </button>
            </div>
          </div>
        )}

        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-blue-900 mb-3">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center">
              <Upload className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-medium text-blue-900 mb-1">1. Upload</h3>
              <p className="text-blue-700 text-sm">Select an image of the civic issue</p>
            </div>
            <div className="text-center">
              <Scan className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-medium text-blue-900 mb-1">2. Analyze</h3>
              <p className="text-blue-700 text-sm">AI processes and categorizes the issue</p>
            </div>
            <div className="text-center">
              <CheckCircle className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <h3 className="font-medium text-blue-900 mb-1">3. Report</h3>
              <p className="text-blue-700 text-sm">Use results to create detailed report</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageRecognition;