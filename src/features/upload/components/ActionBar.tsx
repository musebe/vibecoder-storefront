import { useEffect, useState } from 'react';

interface ActionBarProps {
  beforeUrl: string;
  afterUrl: string;
  onSave?: () => void;
  isSaving?: boolean;
  allowSave?: boolean;
}

export function ActionBar({
  beforeUrl,
  afterUrl,
  onSave,
  isSaving = false,
  allowSave = true,
}: ActionBarProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className='h-16' />;

  const getDownloadUrl = (url: string) =>
    url.replace('/upload/', '/upload/fl_attachment/');

  // GRID MODE: Compact layout (Downloads + Open New Tab)
  if (!allowSave) {
    return (
      <div className='flex items-center justify-center w-full bg-white/50 backdrop-blur-sm p-3 rounded-2xl border border-gray-100 shadow-sm'>
        <div className='flex items-center gap-2'>
          {/* Raw Actions */}
          <div className='flex bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden'>
            <a
              href={getDownloadUrl(beforeUrl)}
              download
              className='px-3 py-2 hover:bg-gray-50 text-[10px] font-bold uppercase text-gray-500 border-r border-gray-100 flex items-center gap-1'
              title='Download Original'
            >
              <svg
                className='w-3 h-3'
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
              Raw
            </a>
            <a
              href={beforeUrl}
              target='_blank'
              rel='noreferrer'
              className='px-2 py-2 hover:bg-gray-50 text-gray-400 hover:text-gray-600'
              title='Open Original in New Tab'
            >
              <svg
                className='w-3 h-3'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14'
                />
              </svg>
            </a>
          </div>

          <div className='w-px h-4 bg-gray-300' />

          {/* AI Actions */}
          <div className='flex bg-blue-50 rounded-lg border border-blue-100 shadow-sm overflow-hidden'>
            <a
              href={getDownloadUrl(afterUrl)}
              download
              className='px-3 py-2 hover:bg-blue-100 text-[10px] font-bold uppercase text-blue-600 border-r border-blue-200 flex items-center gap-1'
              title='Download Mastered'
            >
              <svg
                className='w-3 h-3'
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
              AI
            </a>
            <a
              href={afterUrl}
              target='_blank'
              rel='noreferrer'
              className='px-2 py-2 hover:bg-blue-100 text-blue-400 hover:text-blue-600'
              title='Open Mastered in New Tab'
            >
              <svg
                className='w-3 h-3'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14'
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    );
  }

  // EDITOR MODE: Full layout
  return (
    <div className='flex flex-col md:flex-row items-center justify-between w-full bg-white/80 backdrop-blur-md p-4 rounded-4xl border border-gray-100 shadow-sm gap-4'>
      <div className='flex items-center gap-3'>
        {/* Original Group */}
        <div className='flex items-center bg-gray-50 rounded-xl border border-gray-200'>
          <a
            href={getDownloadUrl(beforeUrl)}
            download
            className='flex items-center gap-2 px-4 py-3 hover:bg-gray-100 rounded-l-xl text-[10px] font-bold uppercase tracking-wider text-gray-600 transition-all border-r border-gray-200'
          >
            <svg
              className='w-4 h-4'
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
            <span>Original</span>
          </a>
          <a
            href={beforeUrl}
            target='_blank'
            rel='noreferrer'
            className='p-3 hover:bg-gray-100 rounded-r-xl text-gray-500'
            title='Open Original in New Tab'
          >
            <svg
              className='w-4 h-4'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14'
              />
            </svg>
          </a>
        </div>

        <div className='hidden md:block w-px h-8 bg-gray-200' />

        {/* Mastered Group */}
        <div className='flex items-center bg-blue-50 rounded-xl border border-blue-100'>
          <a
            href={getDownloadUrl(afterUrl)}
            download
            className='flex items-center gap-2 px-4 py-3 hover:bg-blue-100 rounded-l-xl text-[10px] font-bold uppercase tracking-wider text-blue-700 transition-all border-r border-blue-200'
          >
            <svg
              className='w-4 h-4'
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
            <span>Mastered</span>
          </a>
          <a
            href={afterUrl}
            target='_blank'
            rel='noreferrer'
            className='p-3 hover:bg-blue-100 rounded-r-xl text-blue-600'
            title='Open Mastered in New Tab'
          >
            <svg
              className='w-4 h-4'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14'
              />
            </svg>
          </a>
        </div>
      </div>

      <button
        onClick={onSave}
        disabled={isSaving}
        className='w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-black text-[11px] uppercase tracking-[0.2em] rounded-xl hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2'
      >
        {isSaving ? (
          <>
            <svg
              className='animate-spin h-4 w-4 text-white'
              xmlns='http://www.w3.org/2000/svg'
              fill='none'
              viewBox='0 0 24 24'
            >
              <circle
                className='opacity-25'
                cx='12'
                cy='12'
                r='10'
                stroke='currentColor'
                strokeWidth='4'
              ></circle>
              <path
                className='opacity-75'
                fill='currentColor'
                d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
              ></path>
            </svg>
            <span>Syncing...</span>
          </>
        ) : (
          'Save Mastered Image'
        )}
      </button>
    </div>
  );
}
