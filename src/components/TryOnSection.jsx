import React, { useState, useRef } from 'react';
import { Card, Button, Form, Accordion, Alert, Spinner } from 'react-bootstrap';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { DEFAULT_OVERLAY_PROMPT } from '../utils/overlayPrompt';

/**
 * TryOnSection Component
 * Handles virtual try-on feature - overlaying generated jewelry on user photo
 */
function TryOnSection({ generatedImage, settings, onClose }) {
  const [userPhoto, setUserPhoto] = useState(null);
  const [overlayPrompt, setOverlayPrompt] = useState(DEFAULT_OVERLAY_PROMPT);
  const [overlayResult, setOverlayResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [accordionKey, setAccordionKey] = useState('0');
  const fileInputRef = useRef(null);

  const handlePhotoCapture = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUserPhoto(e.target.result);
        setError('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!userPhoto) {
      setError('Please capture or upload a photo first');
      return;
    }

    setLoading(true);
    setError('');
    setOverlayResult(null);

    try {
      // Extract base64 from data URI
      const generatedImageBase64 = generatedImage.split(',')[1];
      const userPhotoBase64 = userPhoto.split(',')[1];

      // Make API call
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${settings.model}:generateContent`;

      const requestBody = {
        contents: [{
          parts: [
            { text: overlayPrompt },
            { text: '\n**GENERATED JEWELRY IMAGE (Image 1):**' },
            {
              inlineData: {
                mimeType: 'image/png',
                data: generatedImageBase64
              }
            },
            { text: '\n**USER PHOTO (Image 2):**' },
            {
              inlineData: {
                mimeType: 'image/png',
                data: userPhotoBase64
              }
            }
          ]
        }],
        generationConfig: {
          temperature: settings.temperature,
          topK: settings.topK,
          topP: settings.topP,
          maxOutputTokens: settings.maxOutputTokens,
        }
      };

      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': settings.apiKey
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(`API Error: ${errorData.error?.message || response.statusText}`);
      }

      const data = await response.json();

      // Extract generated image
      const parts = data.candidates?.[0]?.content?.parts || [];
      let compositeImage = null;

      for (const part of parts) {
        if (part.inlineData?.data) {
          const mimeType = part.inlineData.mimeType || 'image/jpeg';
          compositeImage = `data:${mimeType};base64,${part.inlineData.data}`;
          break;
        }
      }

      if (!compositeImage) {
        throw new Error('No image found in API response');
      }

      setOverlayResult(compositeImage);
      setError('');
    } catch (err) {
      console.error('Overlay generation error:', err);
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleResetPrompt = () => {
    setOverlayPrompt(DEFAULT_OVERLAY_PROMPT);
  };

  return (
    <Card className="try-on-section my-4" style={{
      border: '1px solid #ddd',
      borderRadius: '2px',
      boxShadow: 'none'
    }}>
      <Card.Header className="d-flex justify-content-between align-items-center" style={{
        background: '#000',
        color: '#fff',
        borderRadius: '2px 2px 0 0',
        padding: '1rem 1.5rem'
      }}>
        <span style={{
          textTransform: 'uppercase',
          letterSpacing: '0.5px',
          fontSize: '0.85rem',
          fontWeight: '500'
        }}>
          Virtual Try-On
        </span>
        <button
          onClick={onClose}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#fff',
            cursor: 'pointer',
            padding: '0.25rem',
            fontSize: '1.2rem'
          }}
          title="Close"
        >
          ×
        </button>
      </Card.Header>
      <Card.Body style={{ padding: '2rem' }}>

        {/* Step 1: Photo Capture */}
        <div className="mb-5">
          <div style={{
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            color: '#999',
            marginBottom: '1rem'
          }}>
            Step 1 — Upload Photo
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="user"
            onChange={handlePhotoCapture}
            style={{ display: 'none' }}
          />

          <div className="d-flex gap-2 flex-wrap mb-3">
            <button
              onClick={() => fileInputRef.current.click()}
              style={{
                background: '#fff',
                border: '1px solid #000',
                color: '#000',
                padding: '0.75rem 1.5rem',
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                fontWeight: '500'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#000';
                e.target.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#fff';
                e.target.style.color = '#000';
              }}
            >
              Take Photo
            </button>
            <button
              onClick={() => {
                fileInputRef.current.removeAttribute('capture');
                fileInputRef.current.click();
              }}
              style={{
                background: '#fff',
                border: '1px solid #000',
                color: '#000',
                padding: '0.75rem 1.5rem',
                fontSize: '0.85rem',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                cursor: 'pointer',
                transition: 'all 0.3s',
                fontWeight: '500'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = '#000';
                e.target.style.color = '#fff';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = '#fff';
                e.target.style.color = '#000';
              }}
            >
              Upload Photo
            </button>
          </div>

          {userPhoto && (
            <div className="user-photo-preview text-center" style={{
              padding: '1.5rem',
              background: '#f8f9fa',
              borderRadius: '2px'
            }}>
              <img
                src={userPhoto}
                alt="Your photo"
                className="img-fluid"
                style={{ maxHeight: '300px', objectFit: 'contain' }}
              />
              <p style={{
                marginTop: '1rem',
                marginBottom: '0',
                fontSize: '0.85rem',
                color: '#666'
              }}>
                Photo uploaded
              </p>
            </div>
          )}
        </div>

        {/* Step 2: Overlay Prompt Editor */}
        <div className="mb-5">
          <div style={{
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            color: '#999',
            marginBottom: '1rem'
          }}>
            Step 2 — Overlay Instructions (Optional)
          </div>

          <Accordion activeKey={accordionKey} onSelect={setAccordionKey}>
            <Accordion.Item eventKey="0">
              <Accordion.Header>
                <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>
                  Edit Overlay Prompt
                </span>
              </Accordion.Header>
              <Accordion.Body>
                <Form.Control
                  as="textarea"
                  rows={15}
                  value={overlayPrompt}
                  onChange={(e) => setOverlayPrompt(e.target.value)}
                  placeholder="Enter the prompt for overlaying jewelry on your photo..."
                  className="font-monospace small"
                  style={{ resize: 'vertical', border: '1px solid #ddd' }}
                />
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={handleResetPrompt}
                    style={{
                      background: 'transparent',
                      border: '1px solid #ddd',
                      color: '#666',
                      padding: '0.5rem 1rem',
                      fontSize: '0.8rem',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      cursor: 'pointer',
                      fontWeight: '500'
                    }}
                  >
                    Reset to Default
                  </button>
                </div>
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </div>

        {/* Step 3: Generate */}
        <div className="mb-4">
          <div style={{
            fontSize: '0.75rem',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            color: '#999',
            marginBottom: '1rem'
          }}>
            Step 3 — Generate
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !userPhoto}
            style={{
              background: loading || !userPhoto ? '#e0e0e0' : '#000',
              border: 'none',
              color: loading || !userPhoto ? '#9e9e9e' : '#fff',
              padding: '1rem 3rem',
              fontSize: '0.85rem',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              cursor: loading || !userPhoto ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s',
              fontWeight: '500',
              width: '100%',
              borderRadius: '2px'
            }}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Generating...
              </>
            ) : (
              'Generate Try-On'
            )}
          </button>

          {!userPhoto && !loading && (
            <p style={{
              textAlign: 'center',
              marginTop: '0.75rem',
              marginBottom: '0',
              fontSize: '0.75rem',
              color: '#999'
            }}>
              Upload a photo to continue
            </p>
          )}
        </div>

        {/* Error Display */}
        {error && (
          <Alert variant="danger" dismissible onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-5">
            <Spinner animation="border" style={{ color: '#000' }} className="mb-3" />
            <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
              Creating your virtual try-on
            </p>
            <p style={{ color: '#999', fontSize: '0.75rem' }}>
              This may take 15-30 seconds
            </p>
          </div>
        )}

        {/* Result Display */}
        {overlayResult && !loading && (
          <div className="overlay-result mt-5">
            <div style={{
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              color: '#999',
              marginBottom: '1.5rem',
              textAlign: 'center'
            }}>
              Your Result
            </div>

            {/* Zoomable Result */}
            <div className="result-viewer mb-3">
              <div className="text-center mb-2">
                <small style={{ color: '#999', fontSize: '0.7rem' }}>
                  <span className="d-none d-md-inline">Scroll to zoom • Drag to pan • Double-click to reset</span>
                  <span className="d-inline d-md-none">Pinch to zoom • Drag to pan • Double-tap to reset</span>
                </small>
              </div>

              <TransformWrapper
                initialScale={1}
                minScale={0.5}
                maxScale={4}
                centerOnInit={true}
                doubleClick={{ disabled: false, mode: 'reset' }}
                wheel={{ smoothStep: 0.01 }}
                panning={{ disabled: false, velocityDisabled: false }}
              >
                {({ zoomIn, zoomOut, resetTransform }) => (
                  <>
                    <div className="zoom-controls mb-2 d-none d-md-flex justify-content-center gap-2">
                      <button className="btn btn-sm btn-outline-secondary" onClick={() => zoomOut()}>
                        <i className="bi bi-zoom-out"></i>
                      </button>
                      <button className="btn btn-sm btn-outline-secondary" onClick={() => resetTransform()}>
                        <i className="bi bi-arrow-clockwise"></i>
                      </button>
                      <button className="btn btn-sm btn-outline-secondary" onClick={() => zoomIn()}>
                        <i className="bi bi-zoom-in"></i>
                      </button>
                    </div>

                    <TransformComponent
                      wrapperStyle={{ width: '100%', maxWidth: '100%', margin: '0 auto' }}
                      contentStyle={{ width: '100%', maxWidth: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                    >
                      <img
                        src={overlayResult}
                        alt="Virtual try-on result"
                        style={{ maxWidth: '100%', height: 'auto', display: 'block', userSelect: 'none' }}
                      />
                    </TransformComponent>
                  </>
                )}
              </TransformWrapper>
            </div>

            {/* Download Button */}
            <div className="text-center mt-4">
              <a
                href={overlayResult}
                download="virtual-tryon.png"
                style={{
                  display: 'inline-block',
                  background: '#000',
                  border: 'none',
                  color: '#fff',
                  padding: '1rem 3rem',
                  fontSize: '0.85rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  textDecoration: 'none',
                  fontWeight: '500',
                  borderRadius: '2px',
                  transition: 'all 0.3s'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = '#1a1a1a';
                  e.target.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = '#000';
                  e.target.style.transform = 'translateY(0)';
                }}
              >
                Download Image
              </a>
            </div>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}

export default TryOnSection;
