import { useEffect, useState } from 'react';

export function ActionBar({
  url,
  onSave,
  isSaving,
}: {
  url: string;
  onSave: () => void;
  isSaving: boolean;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className='h-20' />;

  return (
    <div className='flex items-center justify-between w-full bg-white/80 backdrop-blur-md p-4 rounded-2xl border border-gray-100'>
      <a
        href={url.replace('/upload/', '/upload/fl_attachment/')}
        download
        className='p-3 bg-gray-50 rounded-xl border border-gray-200'
      >
        <svg
          className='w-5 h-5'
          fill='none'
          stroke='currentColor'
          viewBox='0 0 24 24'
        >
          <path
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth={2}
            d='M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4'
          />
        </svg>
      </a>

      <button
        onClick={onSave}
        disabled={isSaving}
        className='px-10 py-3 bg-blue-600 text-white font-black text-[11px] uppercase tracking-widest rounded-xl hover:bg-blue-700 disabled:bg-gray-300 transition-all shadow-lg active:scale-95'
      >
        {isSaving ? 'Syncing...' : 'Save Mastered Image'}
      </button>
    </div>
  );
}
