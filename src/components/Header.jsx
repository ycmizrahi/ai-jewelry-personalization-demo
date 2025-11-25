import React from 'react';
import { Container } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';

/**
 * Header Component with inline mode toggle
 * Shared across Gallery and Custom Upload pages
 */
function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const isCustomMode = location.pathname === '/custom';

  const handleToggle = () => {
    if (isCustomMode) {
      navigate('/');
    } else {
      navigate('/custom');
    }
  };

  return (
    <header className="app-header">
      <Container>
        <div className="header-content" style={{ justifyContent: 'space-between' }}>
          {/* Left side: Logo and Title */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
            <div className="header-icon">
              <i className="bi bi-gem"></i>
            </div>
            <div className="header-text">
              <h1 className="header-title">AI Personalizer</h1>
            </div>
          </div>

          {/* Right side: Mode Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span
              style={{
                fontSize: '0.75rem',
                color: isCustomMode ? '#adb5bd' : '#ffffff',
                fontWeight: isCustomMode ? '400' : '600',
                transition: 'all 0.2s'
              }}
            >
              <i className="bi bi-images me-1"></i>
              Gallery
            </span>
            <div
              onClick={handleToggle}
              style={{
                width: '44px',
                height: '24px',
                backgroundColor: isCustomMode ? '#0d6efd' : '#6c757d',
                borderRadius: '12px',
                position: 'relative',
                cursor: 'pointer',
                transition: 'background-color 0.2s',
                boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
              }}
            >
              <div
                style={{
                  width: '20px',
                  height: '20px',
                  backgroundColor: '#ffffff',
                  borderRadius: '50%',
                  position: 'absolute',
                  top: '2px',
                  left: isCustomMode ? '22px' : '2px',
                  transition: 'left 0.2s',
                  boxShadow: '0 1px 3px rgba(0,0,0,0.3)'
                }}
              />
            </div>
            <span
              style={{
                fontSize: '0.75rem',
                color: isCustomMode ? '#ffffff' : '#adb5bd',
                fontWeight: isCustomMode ? '600' : '400',
                transition: 'all 0.2s'
              }}
            >
              <i className="bi bi-cloud-upload me-1"></i>
              Custom
            </span>
          </div>
        </div>
      </Container>
    </header>
  );
}

export default Header;
