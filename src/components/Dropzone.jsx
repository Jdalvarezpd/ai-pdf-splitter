import React, { useState, useRef } from 'react';
import { FileUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function Dropzone({ onFileSelected, isLoading }) {
  const { t } = useLanguage();
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!isLoading) setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (isLoading) return;
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (isLoading) return;
    
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
      e.target.value = null; // Reset
    }
  };

  const processFile = (file) => {
    if (file.type !== 'application/pdf') {
      alert(t('dropzone_error_invalid'));
      return;
    }
    
    // Limits
    const MAX_SIZE_MB = 100; // Giving some leeway for PDFs
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      alert(t('dropzone_error_limit', { max: MAX_SIZE_MB }));
      return;
    }
    
    onFileSelected(file);
  };

  return (
    <div 
      className={`glass-panel animate-fade-in animate-delay-1`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => !isLoading && fileInputRef.current.click()}
      style={{
        padding: '4rem 2rem',
        textAlign: 'center',
        cursor: isLoading ? 'not-allowed' : 'pointer',
        border: `2px dashed ${isDragging ? 'hsl(var(--color-primary))' : 'hsla(var(--text-secondary), 0.3)'}`,
        transition: 'all var(--transition-normal)',
        transform: isDragging ? 'scale(1.02)' : 'scale(1)',
        backgroundColor: isDragging 
          ? 'hsla(var(--color-primary), 0.1)' 
          : 'hsla(var(--bg-glass), 0.4)',
        opacity: isLoading ? 0.6 : 1
      }}
    >
      <input 
        type="file" 
        accept="application/pdf"
        ref={fileInputRef} 
        style={{ display: 'none' }}
        onChange={handleFileChange}
        disabled={isLoading}
      />
      
      <div style={{ 
        width: '80px', 
        height: '80px', 
        borderRadius: '50%', 
        background: 'linear-gradient(135deg, hsla(var(--color-primary), 0.2), hsla(var(--color-secondary), 0.2))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 1.5rem',
        boxShadow: isDragging ? '0 0 0 15px hsla(var(--color-primary), 0.1)' : 'none',
        transition: 'box-shadow 0.3s'
      }}>
        <FileUp size={40} color={isLoading ? 'hsl(var(--text-secondary))' : 'hsl(var(--color-primary))'} />
      </div>
      
      <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
        {isLoading ? t('dropzone_title_processing') : t('dropzone_title_idle')}
      </h3>
      <p style={{ color: 'hsl(var(--text-secondary))', marginBottom: '1.5rem' }}>
        {t('dropzone_subtitle')}
      </p>
      
      <button 
        style={{
          background: isLoading 
            ? 'hsla(var(--text-secondary), 0.2)' 
            : 'linear-gradient(135deg, hsl(var(--color-primary)), hsl(var(--color-secondary)))',
          color: isLoading ? 'hsl(var(--text-secondary))' : 'white',
          padding: '0.8rem 3rem',
          borderRadius: 'var(--radius-lg)',
          fontWeight: '600',
          fontSize: '1rem',
          boxShadow: isLoading ? 'none' : '0 4px 15px hsla(var(--color-primary), 0.3)',
          cursor: isLoading ? 'not-allowed' : 'pointer'
        }}
        onClick={(e) => {
          e.stopPropagation();
          if (!isLoading) fileInputRef.current.click();
        }}
        disabled={isLoading}
      >
        {t('dropzone_button')}
      </button>
    </div>
  );
}
