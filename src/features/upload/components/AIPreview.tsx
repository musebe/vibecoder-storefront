import { useState } from 'react';
import { Cloudinary } from '@cloudinary/url-gen';
import { scale } from '@cloudinary/url-gen/actions/resize';
import {
  generativeBackgroundReplace,
  generativeRestore,
  generativeReplace,
  generativeRecolor,
} from '@cloudinary/url-gen/actions/effect';
import { useRouter } from '@tanstack/react-router';
import { saveMasteredImage } from '../server/upload.fn';
import { CompareSlider } from './CompareSlider';
import { ActionBar } from './ActionBar';

const cld = new Cloudinary({
  cloud: { cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME },
});

export function AIPreview({ publicId, config, masteredChain, onRework }: any) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);

  // Separate instances to ensure unique transformation chains
  const rawImage = cld
    .image(publicId)
    .format('auto')
    .quality('auto')
    .resize(scale().width(800));
  const aiImage = cld
    .image(publicId)
    .format('auto')
    .quality('auto')
    .resize(scale().width(800));

  /**
   * RECONSTRUCTION LOGIC
   * Priority 1: Use live Art Director config
   * Priority 2: Use saved metadata chain for Gallery
   */
  if (config) {
    if (config.restore) aiImage.effect(generativeRestore());
    if (config.bgReplace)
      aiImage.effect(generativeBackgroundReplace().prompt(config.bgReplace));
    if (config.recolor?.item && config.recolor?.color) {
      aiImage.effect(
        generativeRecolor(config.recolor.item, config.recolor.color),
      );
    }
    if (config.replace?.from && config.replace?.to) {
      aiImage.effect(
        generativeReplace().from(config.replace.from).to(config.replace.to),
      );
    }
  } else if (masteredChain) {
    // This is the fix for the Gallery view not showing the AI master
    aiImage.addTransformation(masteredChain);
  }

  const handleSave = async () => {
    if (isSaving) return;
    setIsSaving(true);
    try {
      const res = await saveMasteredImage({
        data: { publicId, transformation: aiImage.toString() },
      });
      if (res.success) await router.invalidate();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className='w-full space-y-4 animate-in fade-in duration-500'>
      <CompareSlider before={rawImage} after={aiImage} onRework={onRework} />
      <ActionBar
        url={aiImage.toURL()}
        onSave={handleSave}
        isSaving={isSaving}
      />
    </div>
  );
}
