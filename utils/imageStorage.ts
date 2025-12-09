// 이미지 저장소 관리 유틸리티

const STORAGE_KEY = 'aceguard_hero_images';

export interface HeroSlide {
  image: string;
  title: string;
  subtitle: string;
  description: string;
}

// 로컬 스토리지에서 이미지 가져오기
export const getStoredHeroSlides = (): HeroSlide[] | null => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('이미지 로드 실패:', error);
  }
  return null;
};

// 로컬 스토리지에 이미지 저장하기
export const saveHeroSlides = (slides: HeroSlide[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(slides));
    // 같은 탭에서도 업데이트 이벤트 발생
    window.dispatchEvent(new Event('heroImagesUpdated'));
  } catch (error) {
    console.error('이미지 저장 실패:', error);
  }
};

// 파일을 Base64로 변환
export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('파일 읽기 실패'));
      }
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

// 이미지 URL이 유효한지 확인
export const isValidImageUrl = (url: string): boolean => {
  return url.startsWith('http://') || 
         url.startsWith('https://') || 
         url.startsWith('data:image/') ||
         url.startsWith('/');
};

