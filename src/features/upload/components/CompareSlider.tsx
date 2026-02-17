import { AdvancedImage } from '@cloudinary/react';
import type { CloudinaryImage } from '@cloudinary/url-gen';

/**
 * High-fidelity comparison slider.
 * Fix: object-contain preserves aspect ratio for zero distortion.
 */
export function CompareSlider({
  before,
  after,
  onRework,
}: {
  before: CloudinaryImage;
  after: CloudinaryImage;
  onRework?: () => void;
}) {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-4 rounded-[2.5rem] shadow-sm border border-gray-100'>
      <div className='flex flex-col gap-2'>
        <span className='text-[10px] font-bold uppercase text-gray-400 ml-2 tracking-widest'>
          Original
        </span>
        <div className='aspect-square bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-center overflow-hidden'>
          <AdvancedImage
            cldImg={before}
            className='max-w-full max-h-full object-contain p-4'
          />
        </div>
      </div>

      <div className='flex flex-col gap-2'>
        <span className='text-[10px] font-bold uppercase text-blue-600 ml-2 tracking-widest'>
          AI Remastered
        </span>
        <button
          onClick={onRework}
          className='aspect-square bg-white rounded-2xl border-2 border-blue-50 flex items-center justify-center overflow-hidden relative group cursor-pointer'
        >
          <AdvancedImage
            cldImg={after}
            className='max-w-full max-h-full object-contain p-4 z-10 transition-transform group-hover:scale-105'
          />
          <div className='absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-20'>
            <span className='bg-white text-blue-600 text-[10px] font-black px-4 py-2 rounded-full shadow-lg'>
              Click to Rework 🛠️
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}
