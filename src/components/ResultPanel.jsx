import React from 'react';
import { DownloadCloud, RotateCcw, File, Loader2, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export function ResultPanel({ file, pagesCount, isLoading, onDownloadZip, onReset }) {
  const { t } = useLanguage();
  
  if (!file && !isLoading) return null;

  return (
    <div className="animate-fade-in animate-delay-2" style={{ marginTop: '2rem' }}>
      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h3 style={{ fontSize: '1.25rem', margin: '0 0 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {isLoading ? <Loader2 className="animate-spin" size={24} color="hsl(var(--color-primary))" /> : <CheckCircle2 size={24} color="hsl(var(--text-success))" />}
          {t('result_title')}
        </h3>

        {file && (
          <div style={{ background: 'hsla(var(--bg-surface), 0.6)', padding: '1.5rem', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
            <File size={32} color="hsl(var(--color-primary))" />
            <div style={{ flex: 1 }}>
              <h4 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem' }}>{file.name}</h4>
              <p style={{ margin: 0, color: 'hsl(var(--text-secondary))', fontSize: '0.9rem' }}>
                {pagesCount ? t('result_pages', { count: pagesCount }) : t('result_detecting')}
              </p>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          <button
            onClick={onReset}
            disabled={isLoading}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'hsla(var(--text-secondary), 0.1)',
              color: 'hsl(var(--text-primary))',
              padding: '0.75rem 1.5rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.95rem',
              fontWeight: '600',
              opacity: isLoading ? 0.5 : 1
            }}
            onMouseOver={(e) => !isLoading && (e.currentTarget.style.background = 'hsla(var(--text-secondary), 0.2)')}
            onMouseOut={(e) => !isLoading && (e.currentTarget.style.background = 'hsla(var(--text-secondary), 0.1)')}
          >
            <RotateCcw size={18} /> {t('button_reset')}
          </button>
          
          <button
            onClick={onDownloadZip}
            disabled={isLoading || !pagesCount}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'linear-gradient(135deg, hsl(var(--color-primary)), hsl(var(--color-secondary)))',
              color: 'white',
              padding: '0.75rem 2rem',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.95rem',
              fontWeight: '600',
              boxShadow: '0 4px 10px hsla(var(--color-primary), 0.3)',
              opacity: isLoading || !pagesCount ? 0.5 : 1
            }}
            onMouseOver={(e) => !(isLoading || !pagesCount) && (e.currentTarget.style.transform = 'translateY(-2px)')}
            onMouseOut={(e) => !(isLoading || !pagesCount) && (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <DownloadCloud size={18} /> {t('button_download')}
          </button>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin { 100% { transform: rotate(360deg); } }
        .animate-spin { animation: spin 1.5s linear infinite; }
      `}} />
    </div>
  );
}
