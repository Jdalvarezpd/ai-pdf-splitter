import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const { language, changeLanguage } = useLanguage();

  return (
    <div style={{ position: 'fixed', top: '1rem', right: '1rem', zIndex: 100 }}>
      <div 
        className="glass-panel"
        style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.2rem', 
          padding: '0.3rem', 
          borderRadius: '2rem' 
        }}
      >
        <Globe size={18} color="hsl(var(--text-secondary))" style={{ margin: '0 0.4rem' }} />
        
        <button
          onClick={() => changeLanguage('es')}
          style={{
            background: language === 'es' ? 'linear-gradient(135deg, hsl(var(--color-primary)), hsl(var(--color-secondary)))' : 'transparent',
            color: language === 'es' ? 'white' : 'hsl(var(--text-secondary))',
            padding: '0.4rem 0.8rem',
            borderRadius: '1.5rem',
            fontSize: '0.85rem',
            fontWeight: language === 'es' ? '600' : '500',
            boxShadow: language === 'es' ? '0 2px 8px hsla(var(--color-primary), 0.3)' : 'none'
          }}
        >
          ES
        </button>
        
        <button
          onClick={() => changeLanguage('en')}
          style={{
            background: language === 'en' ? 'linear-gradient(135deg, hsl(var(--color-primary)), hsl(var(--color-secondary)))' : 'transparent',
            color: language === 'en' ? 'white' : 'hsl(var(--text-secondary))',
            padding: '0.4rem 0.8rem',
            borderRadius: '1.5rem',
            fontSize: '0.85rem',
            fontWeight: language === 'en' ? '600' : '500',
            boxShadow: language === 'en' ? '0 2px 8px hsla(var(--color-primary), 0.3)' : 'none'
          }}
        >
          EN
        </button>
      </div>
    </div>
  );
}
