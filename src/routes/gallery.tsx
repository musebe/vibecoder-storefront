import { createFileRoute, Link } from '@tanstack/react-router';
import { AIPreview } from '../features/upload/components/AIPreview';
import {
  getGalleryImages,
  type GalleryImage,
} from '../features/upload/server/upload.fn';

export const Route = createFileRoute('/gallery')({
  component: GalleryPage,
  loader: async () => await getGalleryImages({ data: { limit: 50 } }),
});

/**
 * Full Archive Page for agent-mastered assets.
 * * Fix: Passes 'masteredChain' metadata to AIPreview for persistent reconstruction.
 * * Fix: Uses high-impact spacing to prevent visual clutter.
 */
function GalleryPage() {
  const images = Route.useLoaderData();

  return (
    <div className='min-h-screen bg-gray-50 p-8 pb-32'>
      <div className='max-w-5xl mx-auto'>
        {/* Navigation & Header */}
        <div className='flex items-center gap-6 mb-16'>
          <Link
            to='/'
            className='w-12 h-12 flex items-center justify-center rounded-2xl bg-white border border-gray-200 text-gray-500 hover:border-blue-500 hover:text-blue-600 shadow-sm transition-all active:scale-95'
            title='Back to Art Director'
          >
            &larr;
          </Link>
          <div>
            <h1 className='text-4xl font-black text-gray-900 tracking-tight'>
              Full Archive
            </h1>
            <p className='text-gray-500 font-medium'>
              Persistent comparison history of all AI-mastered assets.
            </p>
          </div>
        </div>

        {/* Studio Grid */}
        <div className='grid grid-cols-1 gap-12'>
          {images.length === 0 ? (
            <div className='text-center py-32 bg-white rounded-[3rem] border border-dashed border-gray-300 text-gray-400 italic'>
              The archive is currently empty.
            </div>
          ) : (
            images.map((img: GalleryImage) => (
              <div
                key={img.publicId}
                className='bg-white p-4 rounded-[3rem] border border-gray-100 shadow-sm transition-transform hover:scale-[1.01]'
              >
                {/* CRITICAL SYNC: 
                  Passing 'masteredChain' ensures the AI remastered side 
                  reflects the saved metadata.
                */}
                <AIPreview
                  publicId={img.publicId}
                  masteredChain={img.masteredChain}
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
