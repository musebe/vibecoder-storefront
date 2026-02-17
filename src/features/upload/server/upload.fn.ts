import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { cloudinary } from '@/lib/cloudinary';

/**
 * Represents a processed image asset from the Vibecoder gallery.
 * Now includes optional masteredChain for side-by-side reconstruction.
 */
export interface GalleryImage {
    publicId: string;
    url: string;
    createdAt: string;
    masteredChain?: string | null;
}

/**
 * Generates a cryptographic signature for secure client-side uploads.
 */
export const getUploadSignature = createServerFn({ method: 'POST' })
    .inputValidator((data: unknown) => z.object({}).parse(data))
    .handler(async () => {
        const timestamp = Math.round(new Date().getTime() / 1000);
        const uploadPreset = 'vibecoder_signed';

        const signature = cloudinary.utils.api_sign_request(
            { timestamp, upload_preset: uploadPreset },
            process.env.CLOUDINARY_API_SECRET!
        );

        return {
            signature,
            timestamp,
            uploadPreset,
            apiKey: process.env.CLOUDINARY_API_KEY!,
            cloudName: process.env.VITE_CLOUDINARY_CLOUD_NAME!,
        };
    });

/**
 * Fetches assets and includes their saved AI transformation metadata.
 * * Why: Allows the gallery to render the exact side-by-side view created on the canvas.
 * * Metadata: Pulls 'mastered_chain' to reconstruct AI transformations.
 */
export const getGalleryImages = createServerFn({ method: 'GET' })
    .inputValidator(z.object({ limit: z.number().optional() }))
    .handler(async ({ data }): Promise<GalleryImage[]> => {
        try {
            const result = await cloudinary.search
                .expression('folder:vibecoder_raw AND resource_type:image')
                .with_field('context')
                .sort_by('created_at', 'desc')
                .max_results(data.limit || 12)
                .execute();

            return result.resources.map((res: any) => ({
                publicId: res.public_id,
                url: res.secure_url,
                createdAt: res.created_at,
                masteredChain: res.context?.mastered_chain || null,
            }));
        } catch (error) {
            console.error("Gallery Fetch Error:", error);
            return [];
        }
    });

/**
 * Commits AI instructions to the asset's metadata instead of creating a new file.
 * * Why: Keeps the gallery clean with 1 card per product.
 * * Persistence: Uses 'mastered_chain' context for virtual mastering.
 */
export const saveMasteredImage = createServerFn({ method: 'POST' })
    .inputValidator(z.object({
        publicId: z.string(),
        transformation: z.string()
    }))
    .handler(async ({ data }) => {
        try {
            await cloudinary.uploader.explicit(data.publicId, {
                type: 'upload',
                tags: ['vibecoder_mastered'],
                context: { mastered_chain: data.transformation }
            });
            return { success: true };
        } catch (error) {
            console.error("Mastering Persistence Error:", error);
            return { success: false };
        }
    });