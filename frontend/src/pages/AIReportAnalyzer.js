import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AIReportAnalyzer = () => {
  const { user } = useContext(AuthContext);
  const [selectedFile, setSelectedFile] = useState(null);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [dragActive, setDragActive] = useState(false);

  // Mock AI analysis function (in real app, this would call an AI service)
  const analyzeReport = async (file) => {
    setLoading(true);
    setError('');
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock analysis results based on file type/name
    const mockResults = {
      bloodTest: {
        summary: "Blood test results show overall good health with minor concerns",
        keyFindings: [
          { parameter: "Hemoglobin", value: "13.2 g/dL", status: "normal", range: "12.0-15.5 g/dL" },
          { parameter: "White Blood Cells", value: "8,200/μL", status: "normal", range: "4,000-11,000/μL" },
          { parameter: "Cholesterol", value: "220 mg/dL", status: "elevated", range: "<200 mg/dL" },
          { parameter: "Blood Sugar", value: "95 mg/dL", status: "normal", range: "70-100 mg/dL" }
        ],
        recommendations: [
          "Consider dietary changes to reduce cholesterol levels",
          "Increase physical activity to 150 minutes per week",
          "Follow up with your doctor in 3 months"
        ],
        riskFactors: ["Elevated cholesterol may increase cardiovascular risk"],
        aiConfidence: 92
      },
      xray: {
        summary: "Chest X-ray shows clear lungs with no abnormalities detected",
        keyFindings: [
          { finding: "Lung Fields", status: "Clear", description: "No signs of infection or fluid" },
          { finding: "Heart Size", status: "Normal", description: "Cardiac silhouette within normal limits" },
          { finding: "Bone Structure", status: "Intact", description: "No fractures or abnormalities" }
        ],
        recommendations: [
          "No immediate action required",
          "Continue regular health checkups",
          "Maintain healthy lifestyle"
        ],
        riskFactors: [],
        aiConfidence: 96
      },
      mri: {
        summary: "MRI scan reveals normal brain structure with age-appropriate changes",
        keyFindings: [
          { finding: "Brain Tissue", status: "Normal", description: "No masses or lesions detected" },
          { finding: "Ventricles", status: "Normal", description: "Appropriate size for age" },
          { finding: "Blood Vessels", status: "Patent", description: "No signs of blockage or aneurysm" }
        ],
        recommendations: [
          "Results are within normal limits",
          "Continue current medications as prescribed",
          "Annual follow-up recommended"
        ],
        riskFactors: [],
        aiConfidence: 94
      }
    };

    // Determine report type based on filename
    const fileName = file.name.toLowerCase();
    let reportType = 'bloodTest'; // default
    
    if (fileName.includes('xray') || fileName.includes('chest')) {
      reportType = 'xray';
    } else if (fileName.includes('mri') || fileName.includes('brain')) {
      reportType = 'mri';
    }

    setAnalysisResult(mockResults[reportType]);
    setLoading(false);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setAnalysisResult(null);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
      setAnalysisResult(null);
    }
  };

  const handleAnalyze = () => {
    if (selectedFile) {
      analyzeReport(selectedFile);
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'normal': case 'clear': case 'intact': case 'patent':
        return '#16a34a';
      case 'elevated': case 'high':
        return '#f59e0b';
      case 'low': case 'abnormal':
        return '#dc2626';
      default:
        return '#6b7280';
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #e0e7ff 0%, #f3e8ff 100%)',
      padding: '40px 20px'
    }}>
      <div className="container" style={{ maxWidth: '1200px' }}>
        {/* Header */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '40px',
          marginBottom: '30px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
          textAlign: 'center'
        }}>
          <div style={{ fontSize: '48px', marginBottom: '20px' }}>🤖</div>
          <h1 style={{ 
            fontSize: '36px', 
            fontWeight: 'bold', 
            color: '#1f2937',
            marginBottom: '10px'
          }}>
            AI Report Analyzer
          </h1>
          <p style={{ color: '#6b7280', fontSize: '18px' }}>
            Upload your medical reports for instant AI-powered analysis and insights
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          {/* Upload Section */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '40px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)'
          }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '20px' }}>
              📄 Upload Report
            </h2>

            {/* File Upload Area */}
            <div
              style={{
                border: `3px dashed ${dragActive ? '#667eea' : '#e5e7eb'}`,
                borderRadius: '15px',
                padding: '40px',
                textAlign: 'center',
                background: dragActive ? '#f0f4ff' : '#f9fafb',
                transition: 'all 0.3s',
                cursor: 'pointer',
                marginBottom: '20px'
              }}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => document.getElementById('fileInput').click()}
            >
              <div style={{ fontSize: '48px', marginBottom: '15px' }}>
                {selectedFile ? '📋' : '📁'}
              </div>
              {selectedFile ? (
                <div>
                  <p style={{ fontSize: '18px', color: '#1f2937', fontWeight: '600' }}>
                    {selectedFile.name}
                  </p>
                  <p style={{ color: '#6b7280', fontSize: '14px' }}>
                    Size: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              ) : (
                <div>
                  <p style={{ fontSize: '18px', color: '#4b5563', marginBottom: '10px' }}>
                    Drag & drop your report here
                  </p>
                  <p style={{ color: '#6b7280', fontSize: '14px' }}>
                    or click to browse files
                  </p>
                </div>
              )}
            </div>

            <input
              id="fileInput"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              onChange={handleFileSelect}
              style={{ display: 'none' }}
            />

            {/* Supported Formats */}
            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontSize: '14px', color: '#6b7280', marginBottom: '10px' }}>
                Supported formats:
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {['PDF', 'JPG', 'PNG', 'DOC', 'DOCX'].map(format => (
                  <span key={format} style={{
                    padding: '5px 12px',
                    background: '#f3f4f6',
                    borderRadius: '15px',
                    fontSize: '12px',
                    color: '#4b5563'
                  }}>
                    {format}
                  </span>
                ))}
              </div>
            </div>

            {/* Analyze Button */}
            <button
              onClick={handleAnalyze}
              disabled={!selectedFile || loading}
              style={{
                width: '100%',
                padding: '15px',
                background: (!selectedFile || loading) ? '#9ca3af' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                border: 'none',
                borderRadius: '12px',
                color: 'white',
                fontSize: '16px',
                fontWeight: '600',
                cursor: (!selectedFile || loading) ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s'
              }}
            >
              {loading ? (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                  <div style={{
                    width: '20px',
                    height: '20px',
                    border: '2px solid #ffffff40',
                    borderTop: '2px solid white',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                  }}></div>
                  Analyzing...
                </div>
              ) : (
                '🔍 Analyze Report'
              )}
            </button>
          </div>

          {/* Results Section */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '40px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)'
          }}>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '20px' }}>
              🧠 AI Analysis Results
            </h2>

            {!analysisResult && !loading && (
              <div style={{ textAlign: 'center', padding: '60px 20px', color: '#6b7280' }}>
                <div style={{ fontSize: '64px', marginBottom: '20px' }}>🤖</div>
                <p style={{ fontSize: '16px' }}>Upload a report to see AI analysis</p>
              </div>
            )}

            {loading && (
              <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  border: '4px solid #e5e7eb',
                  borderTop: '4px solid #667eea',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite',
                  margin: '0 auto 20px'
                }}></div>
                <p style={{ color: '#4b5563', fontSize: '16px' }}>AI is analyzing your report...</p>
              </div>
            )}

            {analysisResult && (
              <div>
                {/* AI Confidence */}
                <div style={{
                  padding: '15px',
                  background: 'linear-gradient(135deg, #f0f4ff 0%, #e0e7ff 100%)',
                  borderRadius: '12px',
                  marginBottom: '20px'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#4b5563', fontSize: '14px' }}>AI Confidence</span>
                    <span style={{ color: '#667eea', fontSize: '18px', fontWeight: 'bold' }}>
                      {analysisResult.aiConfidence}%
                    </span>
                  </div>
                  <div style={{
                    width: '100%',
                    height: '8px',
                    background: '#e5e7eb',
                    borderRadius: '4px',
                    marginTop: '8px'
                  }}>
                    <div style={{
                      width: `${analysisResult.aiConfidence}%`,
                      height: '100%',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      borderRadius: '4px',
                      transition: 'width 1s ease-in-out'
                    }}></div>
                  </div>
                </div>

                {/* Summary */}
                <div style={{ marginBottom: '25px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '10px' }}>
                    📋 Summary
                  </h3>
                  <p style={{ color: '#4b5563', lineHeight: '1.6' }}>
                    {analysisResult.summary}
                  </p>
                </div>

                {/* Key Findings */}
                <div style={{ marginBottom: '25px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '15px' }}>
                    🔍 Key Findings
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {analysisResult.keyFindings.map((finding, index) => (
                      <div key={index} style={{
                        padding: '12px',
                        background: '#f9fafb',
                        borderRadius: '8px',
                        borderLeft: `4px solid ${getStatusColor(finding.status || 'normal')}`
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: '600', color: '#1f2937' }}>
                            {finding.parameter || finding.finding}
                          </span>
                          <span style={{
                            padding: '4px 8px',
                            background: getStatusColor(finding.status || 'normal'),
                            color: 'white',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: '600'
                          }}>
                            {finding.status}
                          </span>
                        </div>
                        {finding.value && (
                          <p style={{ color: '#4b5563', fontSize: '14px', marginTop: '5px' }}>
                            Value: {finding.value} {finding.range && `(Normal: ${finding.range})`}
                          </p>
                        )}
                        {finding.description && (
                          <p style={{ color: '#6b7280', fontSize: '14px', marginTop: '5px' }}>
                            {finding.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div style={{ marginBottom: '25px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '15px' }}>
                    💡 Recommendations
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {analysisResult.recommendations.map((rec, index) => (
                      <div key={index} style={{
                        padding: '10px',
                        background: '#f0f9ff',
                        borderRadius: '8px',
                        borderLeft: '4px solid #0ea5e9'
                      }}>
                        <p style={{ color: '#0c4a6e', fontSize: '14px' }}>
                          • {rec}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Risk Factors */}
                {analysisResult.riskFactors.length > 0 && (
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#1f2937', marginBottom: '15px' }}>
                      ⚠️ Risk Factors
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {analysisResult.riskFactors.map((risk, index) => (
                        <div key={index} style={{
                          padding: '10px',
                          background: '#fef3c7',
                          borderRadius: '8px',
                          borderLeft: '4px solid #f59e0b'
                        }}>
                          <p style={{ color: '#92400e', fontSize: '14px' }}>
                            • {risk}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Disclaimer */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: '30px',
          marginTop: '30px',
          boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
          textAlign: 'center'
        }}>
          <p style={{ color: '#6b7280', fontSize: '14px', lineHeight: '1.6' }}>
            <strong>⚠️ Medical Disclaimer:</strong> This AI analysis is for informational purposes only and should not replace professional medical advice. 
            Always consult with qualified healthcare professionals for medical decisions and treatment plans.
          </p>
        </div>
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default AIReportAnalyzer;