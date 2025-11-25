import React, { useState } from 'react';
import { Card, Spinner, Alert, Tabs, Tab, Badge } from 'react-bootstrap';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

/**
 * ResultDisplay Component
 * Shows generation results, loading states, and errors
 * @param {Object} props
 * @param {boolean} props.loading - Whether generation is in progress
 * @param {Object} props.result - Generation result object
 * @param {string} props.error - Error message if any
 * @param {Function} props.onTryOn - Callback when user wants to try on the jewelry
 */
function ResultDisplay({ loading, result, error, onTryOn }) {
  const [activeTab, setActiveTab] = useState('final');

  if (loading) {
    return (
      <Card className="result-display my-4">
        <Card.Body className="text-center py-5">
          <Spinner animation="border" variant="primary" className="mb-3" />
          <h5>Generating Your Personalized Necklace...</h5>
          <p className="text-muted small">
            This may take 10-30 seconds depending on the mode selected
          </p>
          {result?.mode === 'two-step' && (
            <div className="mt-3">
              <Badge bg="info" className="mb-2">Quality Mode Active</Badge>
              <p className="small text-muted mb-0">
                Step 1: Generating image...<br />
                Step 2: Validating quality...<br />
                Step 3: Regenerating if needed...
              </p>
            </div>
          )}
        </Card.Body>
      </Card>
    );
  }

  if (error) {
    return (
      <Alert variant="danger" className="my-4">
        <Alert.Heading>
          <i className="bi bi-x-circle-fill me-2"></i>
          Generation Failed
        </Alert.Heading>
        <p className="mb-0">{error}</p>
        <hr />
        <p className="small mb-0">
          <strong>Common issues:</strong>
          <ul className="mb-0 mt-2">
            <li>Invalid or missing API key</li>
            <li>API quota exceeded</li>
            <li>Network connectivity issues</li>
            <li>Invalid image format or size</li>
          </ul>
        </p>
      </Alert>
    );
  }

  if (!result) {
    return (
      <Card className="result-display my-4 bg-light">
        <Card.Body className="text-center py-5">
          <div className="text-muted">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="64"
              height="64"
              fill="currentColor"
              className="bi bi-image mb-3"
              viewBox="0 0 16 16"
            >
              <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" />
              <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1z" />
            </svg>
            <h5>No Result Yet</h5>
            <p className="small">
              Enter a name, configure settings, and click &quot;Generate Personalized Image&quot; to see results
            </p>
          </div>
        </Card.Body>
      </Card>
    );
  }

  // If we have a result
  const showTabs = result.mode === 'two-step' && result.regenerated && result.firstGeneration;

  return (
    <Card className="result-display my-4">
      <Card.Header className="d-flex justify-content-between align-items-center">
        <span className="fw-bold">
          <i className="bi bi-check-circle-fill me-2"></i>
          Generated Result
        </span>
        <div className="d-flex gap-2 flex-wrap">
          <Badge bg={result.mode === 'two-step' ? 'success' : 'primary'}>
            {result.mode === 'two-step' ? 'Quality Mode' : 'Fast Mode'}
          </Badge>
          {result.generationTime && (
            <Badge bg="info">
              <i className="bi bi-clock-fill me-1"></i>
              {result.generationTime}s
            </Badge>
          )}
        </div>
      </Card.Header>
      <Card.Body>
        {/* Generation Performance Info */}
        {result.generationTime && (
          <Alert variant="light" className="small border mb-3">
            <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
              <div>
                <strong>
                  <i className="bi bi-cpu-fill me-1"></i>
                  Model:
                </strong>{' '}
                <code className="bg-light px-2 py-1 rounded">{result.modelUsed}</code>
              </div>
              <div>
                <strong>
                  <i className="bi bi-stopwatch-fill me-1"></i>
                  Generation Time:
                </strong>{' '}
                <span className="text-primary fw-bold">{result.generationTime}s</span>
                {' '}
                <span className="text-muted">({Math.round(result.generationTimeMs)}ms)</span>
              </div>
            </div>
          </Alert>
        )}

        {/* Validation Info for Two-Step Mode */}
        {result.mode === 'two-step' && result.validation && (
          <Alert
            variant={result.decision === 'ACCEPT' ? 'success' : 'warning'}
            className="small"
          >
            <strong>
              {result.decision === 'ACCEPT' ? (
                <>
                  <i className="bi bi-check-circle-fill me-1"></i>
                  Validation: PASSED
                </>
              ) : (
                <>
                  <i className="bi bi-exclamation-triangle-fill me-1"></i>
                  Validation: FAILED
                </>
              )}
            </strong>
            <ul className="mb-0 mt-2 small">
              <li>Text Accuracy: {result.validation.text_accurate ? <i className="bi bi-check-lg text-success"></i> : <i className="bi bi-x-lg text-danger"></i>}</li>
              <li>Spacing & Layout: {result.validation.spacing_good ? <i className="bi bi-check-lg text-success"></i> : <i className="bi bi-x-lg text-danger"></i>}</li>
              <li>Visual Quality: {result.validation.quality_good ? <i className="bi bi-check-lg text-success"></i> : <i className="bi bi-x-lg text-danger"></i>}</li>
              <li>Element Count: {result.validation.element_count_correct ? <i className="bi bi-check-lg text-success"></i> : <i className="bi bi-x-lg text-danger"></i>}</li>
              <li>Style Consistency: {result.validation.style_consistent ? <i className="bi bi-check-lg text-success"></i> : <i className="bi bi-x-lg text-danger"></i>}</li>
            </ul>
            {result.validation.issues?.length > 0 && (
              <div className="mt-2">
                <strong>Issues Found:</strong>
                <ul className="mb-0 mt-1">
                  {result.validation.issues.map((issue, i) => (
                    <li key={i}>{issue}</li>
                  ))}
                </ul>
              </div>
            )}
            {result.regenerated && (
              <div className="mt-2">
                <Badge bg="info">Image was regenerated for better quality</Badge>
              </div>
            )}
          </Alert>
        )}

        {/* Image Display with Tabs (if applicable) */}
        {showTabs ? (
          <Tabs activeKey={activeTab} onSelect={setActiveTab} className="mb-3">
            <Tab eventKey="final" title="Final Image">
              <ImageViewer src={result.image} />
            </Tab>
            <Tab eventKey="first" title="First Generation">
              <ImageViewer src={result.firstGeneration} />
            </Tab>
          </Tabs>
        ) : (
          <ImageViewer src={result.image} />
        )}

        {/* Action Buttons */}
        <div className="mt-3 d-flex justify-content-center gap-2 flex-wrap">
          <a
            href={result.image}
            download="personalized-necklace.png"
            className="btn btn-primary"
          >
            <i className="bi bi-download me-2"></i>
            Download
          </a>
          <button
            onClick={onTryOn}
            className="btn btn-success"
            title="Try on the jewelry with your photo"
          >
            <i className="bi bi-camera-fill me-2"></i>
            Try On
          </button>
        </div>
      </Card.Body>
    </Card>
  );
}

/**
 * ImageViewer Sub-component
 * Mobile-first image viewer with pinch-to-zoom and pan
 */
function ImageViewer({ src }) {
  return (
    <div className="image-viewer">
      {/* Instructions for users */}
      <div className="text-center mb-3">
        <small className="text-muted">
          <i className="bi bi-info-circle me-1"></i>
          <span className="d-none d-md-inline">Use mouse wheel to zoom, drag to pan, or double-click to reset</span>
          <span className="d-inline d-md-none">Pinch to zoom, drag to pan, or double-tap to reset</span>
        </small>
      </div>

      {/* Zoomable image container */}
      <TransformWrapper
        initialScale={1}
        minScale={0.5}
        maxScale={4}
        centerOnInit={true}
        doubleClick={{
          disabled: false,
          mode: 'reset'
        }}
        wheel={{
          smoothStep: 0.01
        }}
        panning={{
          disabled: false,
          velocityDisabled: false
        }}
      >
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            {/* Optional control buttons for desktop users */}
            <div className="zoom-controls mb-2 d-none d-md-flex justify-content-center gap-2">
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => zoomOut()}
                title="Zoom out"
              >
                <i className="bi bi-zoom-out"></i>
              </button>
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => resetTransform()}
                title="Reset zoom"
              >
                <i className="bi bi-arrow-clockwise"></i>
              </button>
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => zoomIn()}
                title="Zoom in"
              >
                <i className="bi bi-zoom-in"></i>
              </button>
            </div>

            <TransformComponent
              wrapperStyle={{
                width: '100%',
                maxWidth: '100%',
                margin: '0 auto'
              }}
              contentStyle={{
                width: '100%',
                maxWidth: '100%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
              }}
            >
              <img
                src={src}
                alt="Generated personalized necklace"
                style={{
                  maxWidth: '100%',
                  height: 'auto',
                  display: 'block',
                  userSelect: 'none'
                }}
              />
            </TransformComponent>
          </>
        )}
      </TransformWrapper>
    </div>
  );
}

export default ResultDisplay;
