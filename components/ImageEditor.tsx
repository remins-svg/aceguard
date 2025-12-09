import React, { useState, useEffect } from 'react';
import { X, Upload, Save, Edit2, Trash2, Plus } from 'lucide-react';
import { HERO_SLIDES } from '../constants';
import { getStoredHeroSlides, saveHeroSlides, fileToBase64, isValidImageUrl, HeroSlide } from '../utils/imageStorage';

interface ImageEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ isOpen, onClose, onSave }) => {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      // 저장된 이미지가 있으면 사용, 없으면 기본값 사용
      const stored = getStoredHeroSlides();
      setSlides(stored || HERO_SLIDES);
    }
  }, [isOpen]);

  const handleImageChange = async (index: number, file: File | null, url?: string) => {
    if (file) {
      try {
        const base64 = await fileToBase64(file);
        const newSlides = [...slides];
        newSlides[index].image = base64;
        setSlides(newSlides);
        setPreviewUrl(base64);
      } catch (error) {
        alert('이미지 업로드에 실패했습니다.');
      }
    } else if (url) {
      const newSlides = [...slides];
      newSlides[index].image = url;
      setSlides(newSlides);
      setPreviewUrl(url);
    }
  };

  const handleSave = () => {
    saveHeroSlides(slides);
    onSave();
    onClose();
    alert('이미지가 저장되었습니다! 페이지를 새로고침하면 변경사항이 적용됩니다.');
  };

  const handleAddSlide = () => {
    setSlides([
      ...slides,
      {
        image: '',
        title: '새 슬라이드',
        subtitle: 'New Slide',
        description: '설명을 입력하세요'
      }
    ]);
  };

  const handleDeleteSlide = (index: number) => {
    if (slides.length <= 1) {
      alert('최소 1개의 슬라이드는 필요합니다.');
      return;
    }
    if (confirm('이 슬라이드를 삭제하시겠습니까?')) {
      const newSlides = slides.filter((_, i) => i !== index);
      setSlides(newSlides);
    }
  };

  const handleTextChange = (index: number, field: keyof HeroSlide, value: string) => {
    const newSlides = [...slides];
    (newSlides[index] as any)[field] = value;
    setSlides(newSlides);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-navy-900 border border-gold-500/30 rounded-sm w-full max-w-4xl my-8 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-navy-950 border-b border-gold-500/30 p-6 flex justify-between items-center z-10">
          <h2 className="text-2xl font-bold text-gold-500">홈페이지 이미지 관리</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {slides.map((slide, index) => (
            <div
              key={index}
              className="bg-navy-950 border border-white/10 rounded-sm p-6 space-y-4"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-white">슬라이드 {index + 1}</h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditingIndex(editingIndex === index ? null : index)}
                    className="px-4 py-2 bg-gold-600 hover:bg-gold-500 text-white rounded-sm transition-colors flex items-center gap-2"
                  >
                    <Edit2 className="w-4 h-4" />
                    {editingIndex === index ? '취소' : '편집'}
                  </button>
                  {slides.length > 1 && (
                    <button
                      onClick={() => handleDeleteSlide(index)}
                      className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-sm transition-colors flex items-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      삭제
                    </button>
                  )}
                </div>
              </div>

              {/* 이미지 미리보기 */}
              <div className="relative w-full h-48 bg-navy-800 rounded-sm overflow-hidden">
                {slide.image ? (
                  <img
                    src={slide.image}
                    alt={`슬라이드 ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23333" width="400" height="300"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3E이미지 로드 실패%3C/text%3E%3C/svg%3E';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                    이미지 없음
                  </div>
                )}
              </div>

              {/* 편집 모드 */}
              {editingIndex === index && (
                <div className="space-y-4 pt-4 border-t border-white/10">
                  {/* 이미지 업로드 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      이미지 변경
                    </label>
                    <div className="flex gap-2">
                      <label className="flex-1 cursor-pointer">
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              handleImageChange(index, file);
                            }
                          }}
                        />
                        <div className="px-4 py-2 bg-navy-800 hover:bg-navy-700 text-white rounded-sm transition-colors flex items-center justify-center gap-2">
                          <Upload className="w-4 h-4" />
                          파일 선택
                        </div>
                      </label>
                      <span className="text-gray-400 self-center">또는</span>
                      <input
                        type="text"
                        placeholder="이미지 URL 입력"
                        value={slide.image}
                        onChange={(e) => handleImageChange(index, null, e.target.value)}
                        className="flex-1 px-4 py-2 bg-navy-800 text-white rounded-sm border border-white/10 focus:border-gold-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* 텍스트 편집 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      제목
                    </label>
                    <input
                      type="text"
                      value={slide.title}
                      onChange={(e) => handleTextChange(index, 'title', e.target.value)}
                      className="w-full px-4 py-2 bg-navy-800 text-white rounded-sm border border-white/10 focus:border-gold-500 focus:outline-none"
                      placeholder="제목을 입력하세요"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      부제목
                    </label>
                    <input
                      type="text"
                      value={slide.subtitle}
                      onChange={(e) => handleTextChange(index, 'subtitle', e.target.value)}
                      className="w-full px-4 py-2 bg-navy-800 text-white rounded-sm border border-white/10 focus:border-gold-500 focus:outline-none"
                      placeholder="부제목을 입력하세요"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      설명
                    </label>
                    <textarea
                      value={slide.description}
                      onChange={(e) => handleTextChange(index, 'description', e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 bg-navy-800 text-white rounded-sm border border-white/10 focus:border-gold-500 focus:outline-none"
                      placeholder="설명을 입력하세요"
                    />
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* 슬라이드 추가 버튼 */}
          <button
            onClick={handleAddSlide}
            className="w-full py-4 border-2 border-dashed border-gold-500/50 hover:border-gold-500 text-gold-500 rounded-sm transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            슬라이드 추가
          </button>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-navy-950 border-t border-gold-500/30 p-6 flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-6 py-3 border border-white/20 hover:border-white/40 text-white rounded-sm transition-colors"
          >
            취소
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-gold-600 hover:bg-gold-500 text-white rounded-sm transition-colors flex items-center gap-2"
          >
            <Save className="w-5 h-5" />
            저장하기
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageEditor;

