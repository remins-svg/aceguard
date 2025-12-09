import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Services from './components/Services';
import PaymentForm from './components/PaymentForm';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import ImageEditor from './components/ImageEditor';
import { Settings } from 'lucide-react';

function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('');
  const [isImageEditorOpen, setIsImageEditorOpen] = useState(false);

  const handleSelectService = (id: string) => {
    setSelectedServiceId(id);
  };

  const handleImageSave = () => {
    // 이미지 저장 후 Hero 컴포넌트에 알림
    window.dispatchEvent(new Event('heroImagesUpdated'));
  };

  return (
    <div className="bg-navy-950 min-h-screen text-white font-sans scroll-smooth">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Process />
        <Services onSelectService={handleSelectService} />
        <PaymentForm selectedServiceId={selectedServiceId} />
      </main>
      <Footer />
      <FloatingCTA />
      
      {/* 이미지 편집 버튼 */}
      <button
        onClick={() => setIsImageEditorOpen(true)}
        className="fixed bottom-24 right-6 z-50 p-4 bg-gold-600 hover:bg-gold-500 text-white rounded-full shadow-lg shadow-gold-500/50 transition-all transform hover:scale-110 flex items-center justify-center"
        title="홈페이지 이미지 편집"
      >
        <Settings className="w-6 h-6" />
      </button>

      {/* 이미지 편집 모달 */}
      <ImageEditor
        isOpen={isImageEditorOpen}
        onClose={() => setIsImageEditorOpen(false)}
        onSave={handleImageSave}
      />
    </div>
  );
}

export default App;