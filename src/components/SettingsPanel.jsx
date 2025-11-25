import React, { useState } from 'react';
import { Accordion, Form, Row, Col, InputGroup } from 'react-bootstrap';

/**
 * SettingsPanel Component
 * Collapsible section with full API configuration settings
 * @param {Object} props
 * @param {Object} props.settings - Current settings object
 * @param {Function} props.onChange - Callback when any setting changes
 */
function SettingsPanel({ settings, onChange }) {
  const [activeKey, setActiveKey] = useState(null);

  const handleChange = (key, value) => {
    onChange({
      ...settings,
      [key]: value
    });
  };

  return (
    <div className="settings-panel-section my-4">
      <Accordion activeKey={activeKey} onSelect={setActiveKey}>
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            <span className="fw-bold">
              <i className="bi bi-gear-fill me-2"></i>
              API Settings & Configuration
            </span>
          </Accordion.Header>
          <Accordion.Body>
            {/* API Key */}
            <Form.Group className="mb-4">
              <Form.Label className="fw-bold">
                <i className="bi bi-key-fill me-2"></i>
                Google Gemini API Key
                <span className="text-danger ms-1">*</span>
              </Form.Label>
              <Form.Control
                type="password"
                value={settings.apiKey}
                onChange={(e) => handleChange('apiKey', e.target.value)}
                placeholder="Enter your API key"
                required
              />
              <Form.Text className="text-muted small">
                Required for AI image generation. Get your key at{' '}
                <a
                  href="https://makersuite.google.com/app/apikey"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google AI Studio
                </a>
              </Form.Text>
            </Form.Group>

            {/* Model Selection */}
            <Form.Group className="mb-4">
              <Form.Label className="fw-bold">
                <i className="bi bi-cpu-fill me-2"></i>
                Model
              </Form.Label>
              <Form.Select
                value={settings.model}
                onChange={(e) => handleChange('model', e.target.value)}
              >
                <option value="gemini-3-pro-image-preview">
                  Gemini 3 Pro Image Preview (Newest, Nov 2025)
                </option>
                <option value="gemini-2.5-flash-image">
                  Gemini 2.5 Flash Image (Recommended)
                </option>
                <option value="gemini-2.0-flash-exp">
                  Gemini 2.0 Flash Experimental
                </option>
              </Form.Select>
              <Form.Text className="text-muted small">
                Different models may produce varying results and costs
              </Form.Text>
            </Form.Group>

            {/* Aspect Ratio */}
            <Form.Group className="mb-4">
              <Form.Label className="fw-bold">
                <i className="bi bi-aspect-ratio me-2"></i>
                Aspect Ratio
              </Form.Label>
              <Form.Select
                value={settings.aspectRatio}
                onChange={(e) => handleChange('aspectRatio', e.target.value)}
              >
                <option value="1:1">1:1 (Square)</option>
                <option value="2:3">2:3 (Portrait)</option>
                <option value="3:2">3:2 (Landscape)</option>
                <option value="3:4">3:4 (Portrait)</option>
                <option value="4:3">4:3 (Landscape)</option>
                <option value="4:5">4:5 (Portrait)</option>
                <option value="5:4">5:4 (Landscape)</option>
                <option value="9:16">9:16 (Mobile Portrait)</option>
                <option value="16:9">16:9 (Widescreen)</option>
                <option value="21:9">21:9 (Ultra Wide)</option>
              </Form.Select>
              <Form.Text className="text-muted small">
                Choose the aspect ratio for generated images
                {!settings.model?.toLowerCase().includes('gemini-3') && (
                  <><br /><strong className="text-warning">⚠️ Only supported by Gemini 3 models</strong></>
                )}
              </Form.Text>
            </Form.Group>

            {/* Image Quality/Size */}
            <Form.Group className="mb-4">
              <Form.Label className="fw-bold">
                <i className="bi bi-image me-2"></i>
                Image Quality
              </Form.Label>
              <Form.Select
                value={settings.imageSize}
                onChange={(e) => handleChange('imageSize', e.target.value)}
              >
                <option value="1K">1K - Standard (1024px)</option>
                <option value="2K">2K - High Quality (2048px)</option>
                <option value="4K">4K - Maximum Quality (4096px)</option>
              </Form.Select>
              <Form.Text className="text-muted small">
                Control image resolution and quality
                {!settings.model?.toLowerCase().includes('gemini-3') && (
                  <><br /><strong className="text-warning">⚠️ Only supported by Gemini 3 models</strong></>
                )}
              </Form.Text>
            </Form.Group>

            {/* Generation Mode */}
            <Form.Group className="mb-4">
              <Form.Label className="fw-bold">
                <i className="bi bi-lightning-charge-fill me-2"></i>
                Generation Mode
              </Form.Label>
              <div>
                <Form.Check
                  type="radio"
                  id="mode-fast"
                  name="generationMode"
                  label={
                    <span>
                      <strong>Fast Mode</strong> - Single API call (1 step)
                      <br />
                      <small className="text-muted">
                        Faster and cheaper, but no quality validation
                      </small>
                    </span>
                  }
                  value="single-step"
                  checked={settings.generationMode === 'single-step'}
                  onChange={(e) => handleChange('generationMode', e.target.value)}
                  className="mb-2"
                />
                <Form.Check
                  type="radio"
                  id="mode-quality"
                  name="generationMode"
                  label={
                    <span>
                      <strong>Quality Mode</strong> - Multi-step with validation (2-3 steps)
                      <br />
                      <small className="text-muted">
                        Validates output and regenerates if needed
                      </small>
                    </span>
                  }
                  value="two-step"
                  checked={settings.generationMode === 'two-step'}
                  onChange={(e) => handleChange('generationMode', e.target.value)}
                />
              </div>
            </Form.Group>

            <hr className="my-4" />

            <h6 className="fw-bold mb-3">
              <i className="bi bi-sliders me-2"></i>
              Advanced Generation Parameters
            </h6>

            {/* Temperature */}
            <Form.Group className="mb-4">
              <Form.Label className="small d-flex justify-content-between">
                <span>
                  <strong>Temperature</strong> - Creativity level
                </span>
                <span className="text-primary">{settings.temperature}</span>
              </Form.Label>
              <Form.Range
                min={0}
                max={1}
                step={0.1}
                value={settings.temperature}
                onChange={(e) => handleChange('temperature', parseFloat(e.target.value))}
              />
              <Form.Text className="text-muted small">
                Lower = more focused and deterministic. Higher = more creative and random.
                <br />
                Recommended: 0.4 for personalization tasks
              </Form.Text>
            </Form.Group>

            {/* Top K */}
            <Form.Group className="mb-4">
              <Form.Label className="small">
                <strong>Top K</strong> - Token sampling size
              </Form.Label>
              <Form.Control
                type="number"
                min={1}
                max={100}
                value={settings.topK}
                onChange={(e) => handleChange('topK', parseInt(e.target.value))}
              />
              <Form.Text className="text-muted small">
                Number of highest probability tokens to consider. Default: 32
              </Form.Text>
            </Form.Group>

            {/* Top P */}
            <Form.Group className="mb-4">
              <Form.Label className="small d-flex justify-content-between">
                <span>
                  <strong>Top P</strong> - Nucleus sampling
                </span>
                <span className="text-primary">{settings.topP}</span>
              </Form.Label>
              <Form.Range
                min={0}
                max={1}
                step={0.05}
                value={settings.topP}
                onChange={(e) => handleChange('topP', parseFloat(e.target.value))}
              />
              <Form.Text className="text-muted small">
                Cumulative probability threshold. Default: 1.0 (disabled)
              </Form.Text>
            </Form.Group>

            {/* Max Output Tokens */}
            <Form.Group className="mb-4">
              <Form.Label className="small">
                <strong>Max Output Tokens</strong>
              </Form.Label>
              <Form.Control
                type="number"
                min={256}
                max={8192}
                step={256}
                value={settings.maxOutputTokens}
                onChange={(e) => handleChange('maxOutputTokens', parseInt(e.target.value))}
              />
              <Form.Text className="text-muted small">
                Maximum tokens for AI response. Higher = larger/more detailed images. Default: 4096
              </Form.Text>
            </Form.Group>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}

export default SettingsPanel;
