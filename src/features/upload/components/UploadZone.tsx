import { useState } from 'react';
import { getUploadSignature } from '../server/upload.fn';

export function UploadZone({
  onUploadComplete,
}: {
  onUploadComplete: (id: string) => void;
}) {
  const [isUploading, setIsUploading] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      // 1. Get Secure Signature
      const { signature, timestamp, apiKey, cloudName, uploadPreset } =
        await getUploadSignature({ data: {} });

      // 2. Upload to Cloudinary
      const formData = new FormData();
      formData.append('file', file);
      formData.append('api_key', apiKey);
      formData.append('timestamp', timestamp.toString());
      formData.append('signature', signature);
      formData.append('upload_preset', uploadPreset);

      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
        {
          method: 'POST',
          body: formData,
        },
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.error?.message);

      // 3. Handoff to AI
      onUploadComplete(data.public_id);
    } catch (err) {
      console.error(err);
      alert('Upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <label className='flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-all border-gray-300 hover:border-blue-500'>
      <div className='flex flex-col items-center pt-5 pb-6'>
        {isUploading ? (
          <div className='animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mb-4' />
        ) : (
          <svg
            className='w-10 h-10 text-gray-400 mb-3'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              d='M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12'
            ></path>
          </svg>
        )}
        <p className='mb-2 text-sm text-gray-500'>
          <span className='font-semibold'>Click to upload</span> raw product
          shot
        </p>
        <p className='text-xs text-gray-500'>
          We'll fix the lighting & background automatically.
        </p>
      </div>
      <input
        type='file'
        className='hidden'
        onChange={handleFile}
        disabled={isUploading}
      />
    </label>
  );
}
