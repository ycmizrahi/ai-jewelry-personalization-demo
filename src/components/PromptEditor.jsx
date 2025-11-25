import React, { useState } from 'react';
import { Accordion, Form, Modal } from 'react-bootstrap';
import { ORIGINAL_PROMPT, OPTIMIZED_PROMPT, SIMPLE_PROMPT } from '../utils/defaultPrompt';

/**
 * PromptEditor Component
 * Collapsible section for editing the full AI prompt
 * @param {Object} props
 * @param {string} props.value - Current prompt value
 * @param {Function} props.onChange - Callback when prompt changes
 * @param {Function} props.onReset - Callback to reset to default
 * @param {string} props.promptTemplate - Current selected template
 * @param {Function} props.onTemplateChange - Callback when template selection changes
 */
function PromptEditor({ value, onChange, onReset, promptTemplate, onTemplateChange }) {
  const [activeKey, setActiveKey] = useState(null);
  const [showFontGuide, setShowFontGuide] = useState(false);

  return (
    <div className="prompt-editor-section my-4">
      <Accordion activeKey={activeKey} onSelect={setActiveKey}>
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            <span className="fw-bold">
              <i className="bi bi-file-text me-2"></i>
              Prompt Editor
            </span>
          </Accordion.Header>
          <Accordion.Body>
            {/* Prompt Template Selector */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-bold">
                <i className="bi bi-layout-text-window-reverse me-2"></i>
                Prompt Template
              </Form.Label>
              <Form.Select
                value={promptTemplate}
                onChange={(e) => onTemplateChange(e.target.value)}
                className="mb-2"
              >
                <option value="original">Original Prompt - Instructional with checklists</option>
                <option value="optimized">Optimized Prompt - Image editing focused (Best Practices)</option>
                <option value="simple">Simple Prompt - Minimal instructions</option>
              </Form.Select>
              <Form.Text className="text-muted small">
                Choose a prompt style to compare results across different approaches
              </Form.Text>
            </Form.Group>

            <Form.Control
              as="textarea"
              rows={20}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Enter the full prompt for the AI..."
              className="font-monospace small"
              style={{ resize: 'vertical' }}
            />
            <div className="mt-3 d-flex gap-2 align-items-center">
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary"
                onClick={onReset}
              >
                Reset to Default
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-info"
                onClick={() => setShowFontGuide(true)}
              >
                <i className="bi bi-eye me-1"></i>
                View Font Guide
              </button>
            </div>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>

      {/* Font Guide Modal */}
      <Modal show={showFontGuide} onHide={() => setShowFontGuide(false)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title>
            <i className="bi bi-fonts me-2"></i>
            Font Guide Reference
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          <img
            src="/assets/font-guide.png"
            alt="Font Guide"
            className="img-fluid"
            style={{ maxHeight: '70vh', objectFit: 'contain' }}
          />
        </Modal.Body>
        <Modal.Footer>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => setShowFontGuide(false)}
          >
            Close
          </button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default PromptEditor;
