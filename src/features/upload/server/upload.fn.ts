import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { cloudinary } from '@/lib/cloudinary';

export interface GalleryImage {
    publicId: string;
    url: string;
    createdAt: string;
    masteredChain?: string | null;
}

export const getUploadSignature = createServerFn({ method: 'POST' })
    .inputValidator((data: unknown) => z.object({}).parse(data))
    .handler(async () => {
        const timestamp = Math.round(new Date().getTime() / 1000);
        return {
            signature: cloudinary.utils.api_sign_request(
                { timestamp, upload_preset: 'vibecoder_signed' },
                process.env.CLOUDINARY_API_SECRET!
            ),
            timestamp,
            uploadPreset: 'vibecoder_signed',
            apiKey: process.env.CLOUDINARY_API_KEY!,
            cloudName: process.env.VITE_CLOUDINARY_CLOUD_NAME!,
        };
    });

/**
 * FIXED: Uses Admin API for INSTANT results (bypassing Search Index delay).
 */
export const getGalleryImages = createServerFn({ method: 'GET' })
    .inputValidator(z.object({ limit: z.number().optional() }))
    .handler(async ({ data }): Promise<GalleryImage[]> => {
        try {
            // Fetch directly from folder (Instant Sync)
            const result = await cloudinary.api.resources({
                type: 'upload',
                prefix: 'vibecoder_raw', // Target our folder
                max_results: data.limit || 50,
                context: true, // Request metadata
                direction: 'desc'
            });

            // Sort manually to ensure absolute latest is first
            const sorted = result.resources.sort((a: any, b: any) =>
                new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
            );

            return sorted.map((res: any) => ({
                publicId: res.public_id,
                url: res.secure_url,
                createdAt: res.created_at,
                // Handle Admin API context structure
                masteredChain: res.context?.custom?.mastered_chain || res.context?.mastered_chain || null,
            }));
        } catch (error) {
            console.error("Gallery Fetch Error:", error);
            return [];
        }
    });

export const saveMasteredImage = createServerFn({ method: 'POST' })
    .inputValidator(z.object({ publicId: z.string(), transformation: z.string() }))
    .handler(async ({ data }) => {
        try {
            await cloudinary.uploader.explicit(data.publicId, {
                type: 'upload',
                context: { mastered_chain: data.transformation }
            });
            return { success: true };
        } catch (error) {
            console.error("Persistence Error:", error);
            return { success: false };
        }
    });