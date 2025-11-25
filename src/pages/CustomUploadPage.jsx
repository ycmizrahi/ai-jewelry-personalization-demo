import React, { useState } from 'react';
import { Container, Button, Alert, Card, Form } from 'react-bootstrap';
import Header from '../components/Header';
import NameInput from '../components/NameInput';
import PromptEditor from '../components/PromptEditor';
import SettingsPanel from '../components/SettingsPanel';
import ResultDisplay from '../components/ResultDisplay';
import TryOnSection from '../components/TryOnSection';
import { DEFAULT_FULL_PROMPT, ORIGINAL_PROMPT, OPTIMIZED_PROMPT, SIMPLE_PROMPT } from '../utils/defaultPrompt';
import { generateSingleStep, generateTwoStep, API_CONFIG, DEFAULT_GENERATION_CONFIG } from '../utils/apiHandler';

function CustomUploadPage() {
  // Upload state
  const [productImage, setProductImage] = useState(null);
  const [productImagePreview, setProductImagePreview] = useState(null);
  const [fontGuide, setFontGuide] = useState(null);
  const [fontGuidePreview, setFontGuidePreview] = useState(null);

  // Name input state
  const [customName, setCustomName] = useState('');

  // Prompt editor state
  const [fullPrompt, setFullPrompt] = useState(DEFAULT_FULL_PROMPT);
  const [promptTemplate, setPromptTemplate] = useState('original');

  // Settings state
  const [settings, setSettings] = useState({
    apiKey: API_CONFIG.apiKey,
    model: 'gemini-2.5-flash-image',
    generationMode: 'single-step',
    temperature: DEFAULT_GENERATION_CONFIG.temperature,
    topK: DEFAULT_GENERATION_CONFIG.topK,
    topP: DEFAULT_GENERATION_CONFIG.topP,
    maxOutputTokens: DEFAULT_GENERATION_CONFIG.maxOutputTokens,
    aspectRatio: '1:1',
    imageSize: '2K',
  });

  // Generation state
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  // Try-on state
  const [showTryOn, setShowTryOn] = useState(false);

  // Handle product image upload
  const handleProductImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setProductImagePreview(reader.result);
        setProductImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle font guide upload
  const handleFontGuideUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setFontGuidePreview(reader.result);
        setFontGuide(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle prompt template change
  const handleTemplateChange = (template) => {
    setPromptTemplate(template);
    if (template === 'original') {
      setFullPrompt(ORIGINAL_PROMPT);
    } else if (template === 'optimized') {
      setFullPrompt(OPTIMIZED_PROMPT);
    } else if (template === 'simple') {
      setFullPrompt(SIMPLE_PROMPT);
    }
  };

  // Reset prompt to currently selected template
  const handleResetPrompt = () => {
    if (promptTemplate === 'original') {
      setFullPrompt(ORIGINAL_PROMPT);
    } else if (promptTemplate === 'optimized') {
      setFullPrompt(OPTIMIZED_PROMPT);
    } else if (promptTemplate === 'simple') {
      setFullPrompt(SIMPLE_PROMPT);
    }
  };

  // Handle try-on activation
  const handleTryOn = () => {
    setShowTryOn(true);
  };

  // Handle try-on close
  const handleCloseTryOn = () => {
    setShowTryOn(false);
  };

  // Validate inputs before generation
  const validateInputs = () => {
    if (!customName.trim()) {
      return 'Please enter a name for personalization';
    }

    if (customName.trim().length > 9) {
      return 'Name must be 9 characters or less';
    }

    if (!productImage) {
      return 'Please upload a product image';
    }

    if (!fontGuide) {
      return 'Please upload a font guide image';
    }

    if (!settings.apiKey || settings.apiKey === 'YOUR_GOOGLE_GEMINI_API_KEY_HERE') {
      return 'Please enter a valid Google Gemini API key in Settings';
    }

    return null;
  };

  // Handle generate button click
  const handleGenerate = async () => {
    // Validate inputs
    const validationError = validateInputs();
    if (validationError) {
      setError(validationError);
      return;
    }

    // Clear previous results
    setError('');
    setResult(null);
    setLoading(true);

    // Start timer
    const startTime = performance.now();

    try {
      // Replace {NAME} placeholder in prompt with actual name
      const processedPrompt = fullPrompt.replace(/{NAME}/g, customName.trim());

      const params = {
        selectedImageUrl: productImage, // Pass the base64 data URL directly
        customName: customName.trim(),
        promptText: processedPrompt,
        model: settings.model,
        generationConfig: {
          temperature: settings.temperature,
          topK: settings.topK,
          topP: settings.topP,
          maxOutputTokens: settings.maxOutputTokens,
        },
        apiKey: settings.apiKey,
        aspectRatio: settings.aspectRatio,
        imageSize: settings.imageSize,
        customFontGuide: fontGuide, // Pass custom font guide
      };

      let generationResult;

      if (settings.generationMode === 'two-step') {
        generationResult = await generateTwoStep(params);
      } else {
        generationResult = await generateSingleStep(params);
      }

      // Calculate generation time
      const endTime = performance.now();
      const generationTimeMs = endTime - startTime;
      const generationTimeSec = (generationTimeMs / 1000).toFixed(2);

      if (generationResult.success) {
        setResult({
          ...generationResult,
          generationTime: generationTimeSec,
          generationTimeMs: generationTimeMs,
          modelUsed: settings.model
        });
        setError('');
      } else {
        setError(generationResult.error || 'Unknown error occurred');
        setResult(null);
      }
    } catch (err) {
      console.error('Generation error:', err);
      setError(err.message || 'An unexpected error occurred');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const isGenerateDisabled = loading || !customName.trim() || !productImage || !fontGuide;

  return (
    <div className="app">
      {/* Header with inline mode toggle */}
      <Header />

      <Container className="pb-5">
        {/* Upload Section */}
        <Card className="my-4">
          <Card.Header className="bg-primary text-white">
            <strong>
              <i className="bi bi-cloud-upload me-2"></i>
              Upload Your Images
            </strong>
          </Card.Header>
          <Card.Body>
            <div className="row">
              {/* Product Image Upload */}
              <div className="col-md-6 mb-3">
                <Form.Group>
                  <Form.Label className="fw-bold">
                    <i className="bi bi-image me-2"></i>
                    Product Image
                    <span className="text-danger ms-1">*</span>
                  </Form.Label>
                  <Form.Control
                    type="file"
                    accept="image/*"
                    onChange={handleProductImageUpload}
                    className="mb-2"
                  />
                  <Form.Text className="text-muted small">
                    Upload the jewelry product image to customize
                  </Form.Text>
                  {productImagePreview && (
                    <div className="mt-3 text-center">
                      <img
                        src={productImagePreview}
                        alt="Product Preview"
                        style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: '8px' }}
                      />
                    </div>
                  )}
                </Form.Group>
              </div>

              {/* Font Guide Upload */}
              <div className="col-md-6 mb-3">
                <Form.Group>
                  <Form.Label className="fw-bold">
                    <i className="bi bi-fonts me-2"></i>
                    Font Guide
                    <span className="text-danger ms-1">*</span>
                  </Form.Label>
                  <Form.Control
                    type="file"
                    accept="image/*"
                    onChange={handleFontGuideUpload}
                    className="mb-2"
                  />
                  <Form.Text className="text-muted small">
                    Upload the font style reference image
                  </Form.Text>
                  {fontGuidePreview && (
                    <div className="mt-3 text-center">
                      <img
                        src={fontGuidePreview}
                        alt="Font Guide Preview"
                        style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: '8px' }}
                      />
                    </div>
                  )}
                </Form.Group>
              </div>
            </div>
          </Card.Body>
        </Card>

        {/* Name Input */}
        <NameInput value={customName} onChange={setCustomName} />

        {/* Prompt Editor (Collapsible) */}
        <PromptEditor
          value={fullPrompt}
          onChange={setFullPrompt}
          onReset={handleResetPrompt}
          promptTemplate={promptTemplate}
          onTemplateChange={handleTemplateChange}
        />

        {/* Settings Panel (Collapsible) */}
        <SettingsPanel settings={settings} onChange={setSettings} />

        {/* Generate Button */}
        <div className="generate-section my-4 text-center">
          <Button
            onClick={handleGenerate}
            disabled={isGenerateDisabled}
            className="btn-generate"
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Generating...
              </>
            ) : (
              'Generate Image'
            )}
          </Button>

          {isGenerateDisabled && !loading && (
            <p className="text-muted small mt-2 mb-0">
              {!customName.trim() && 'Please enter a name to continue'}
              {!productImage && customName.trim() && ' • Upload product image'}
              {!fontGuide && customName.trim() && productImage && ' • Upload font guide'}
            </p>
          )}
        </div>

        {/* Result Display - Only show after generation starts */}
        {(loading || result || error) && (
          <ResultDisplay
            loading={loading}
            result={result}
            error={error && !loading ? error : ''}
            onTryOn={handleTryOn}
          />
        )}

        {/* Try-On Section (shown after clicking Try On Photo) */}
        {showTryOn && result && (
          <TryOnSection
            generatedImage={result.image}
            settings={settings}
            onClose={handleCloseTryOn}
          />
        )}
      </Container>
    </div>
  );
}

export default CustomUploadPage;
