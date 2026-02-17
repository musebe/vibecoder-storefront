import { createFileRoute, Link } from '@tanstack/react-router';
import { useState, useRef } from 'react';
import { UploadZone } from '../features/upload/components/UploadZone';
import { AIPreview } from '../features/upload/components/AIPreview';
import {
  AIControlPanel,
  type AIConfig,
} from '../features/upload/components/AIControlPanel';
import {
  getGalleryImages,
  type GalleryImage,
} from '../features/upload/server/upload.fn';

export const Route = createFileRoute('/')({
  loader: async () => await getGalleryImages({ data: { limit: 3 } }),
  component: Home,
});

function Home() {
  const latestImages = Route.useLoaderData();
  const [newUploadId, setNewUploadId] = useState<string>('');
  const [aiConfig, setAiConfig] = useState<AIConfig | undefined>(undefined);

  // Reference for smooth scrolling back to the Art Director
  const editorRef = useRef<HTMLDivElement>(null);

  /**
   * Triggers the "Rework" flow.
   * * Why: Resets the editor with an existing asset's ID and scrolls to the panel.
   */
  const handleRework = (publicId: string) => {
    setNewUploadId(publicId);
    setAiConfig(undefined); // Reset config to let the user start fresh or see saved state
    editorRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className='min-h-screen bg-white p-8 pb-24'>
      <div className='max-w-6xl mx-auto flex flex-col items-center'>
        {/* Art Director Section */}
        <div ref={editorRef} className='w-full flex flex-col items-center'>
          <header className='text-center mb-12'>
            <h1 className='text-4xl font-black text-gray-900 mb-2 tracking-tighter'>
              Vibecoder Storefront
            </h1>
            <p className='text-[10px] font-bold uppercase tracking-widest text-blue-600'>
              AI Product Photography Pipeline
            </p>
          </header>

          <main className='grid grid-cols-1 lg:grid-cols-3 gap-12 w-full mb-32'>
            <section className='space-y-6'>
              <UploadZone onUploadComplete={setNewUploadId} />
              {newUploadId && <AIControlPanel onChange={setAiConfig} />}
            </section>

            <section className='lg:col-span-2'>
              {newUploadId ? (
                /* Primary Editor: Uses default variant="editor" (Full Controls) */
                <AIPreview publicId={newUploadId} config={aiConfig} />
              ) : (
                <div className='h-full border-2 border-dashed border-gray-100 rounded-[3rem] bg-gray-50 flex items-center justify-center text-gray-300 italic'>
                  Upload to launch Art Director
                </div>
              )}
            </section>
          </main>
        </div>

        {/* Gallery Section */}
        <section className='w-full'>
          <div className='flex justify-between items-end mb-8 border-b border-gray-100 pb-4'>
            <h2 className='text-xl font-bold text-gray-900'>
              Recent Mastered Assets
            </h2>
            <Link
              to='/gallery'
              className='text-sm font-bold text-blue-600 hover:underline'
            >
              View Full Archive &rarr;
            </Link>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            {latestImages.map((img: GalleryImage) => (
              <div
                key={img.publicId}
                className='hover:scale-[1.02] transition-transform cursor-pointer'
              >
                {/* CRITICAL FIX: 
                  1. Pass 'masteredChain' for persistence.
                  2. Pass variant="grid" to hide the big Save button and fix overlapping.
                */}
                <AIPreview
                  publicId={img.publicId}
                  masteredChain={img.masteredChain}
                  onRework={() => handleRework(img.publicId)}
                  variant='grid'
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
