import React, { useState } from 'react';
import { Header } from './components/Header';
import { Dropzone } from './components/Dropzone';
import { ResultPanel } from './components/ResultPanel';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { useLanguage } from './context/LanguageContext';
import { splitPdfBytes, downloadFile } from './utils/pdfSplitter';

function App() {
  const { t } = useLanguage();
  const [file, setFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [pagesCount, setPagesCount] = useState(0);
  const [resultZipBlob, setResultZipBlob] = useState(null);

  const handleFileSelected = async (selectedFile) => {
    setFile(selectedFile);
    setIsProcessing(true);
    setPagesCount(0);
    setResultZipBlob(null);

    // Give UI a tiny moment to update state before heavy thread locking begins
    setTimeout(async () => {
      const result = await splitPdfBytes(selectedFile);
      
      if (result.success) {
        setPagesCount(result.pagesCount);
        setResultZipBlob(result.zipBlob);
      } else {
        alert(t('app_error'));
        setFile(null);
      }
      setIsProcessing(false);
    }, 100);
  };

  const handleDownloadZip = () => {
    if (resultZipBlob) {
      downloadFile(resultZipBlob, 'pdf-dividido.zip');
    }
  };

  const handleReset = () => {
    setFile(null);
    setPagesCount(0);
    setResultZipBlob(null);
  };

  return (
    <div className="container">
      <LanguageSwitcher />
      <Header />
      
      <main className="main-content">
        {!file ? (
          <Dropzone onFileSelected={handleFileSelected} isLoading={false} />
        ) : (
          <ResultPanel 
            file={file} 
            pagesCount={pagesCount} 
            isLoading={isProcessing} 
            onDownloadZip={handleDownloadZip}
            onReset={handleReset}
          />
        )}
      </main>
      
      <footer style={{ marginTop: '4rem', textAlign: 'center', color: 'hsla(var(--text-secondary), 0.6)', fontSize: '0.9rem' }}>
        <p>Premium PDF Splitter © {new Date().getFullYear()}. {t('footer_text')}</p>
      </footer>
    </div>
  );
}

export default App;
