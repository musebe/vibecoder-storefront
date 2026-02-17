import { useState } from 'react';

export type AIConfig = {
  removeBg: boolean;
  restore: boolean;
  fill: boolean;
  replace: { from: string; to: string } | null;
  recolor: { item: string; color: string } | null;
  bgReplace: string | null; // The prompt text
};

type Props = {
  onChange: (config: AIConfig) => void;
};

export function AIControlPanel({ onChange }: Props) {
  const [config, setConfig] = useState<AIConfig>({
    removeBg: false,
    restore: false,
    fill: false,
    replace: null,
    recolor: null,
    bgReplace: null,
  });

  const update = (key: keyof AIConfig, value: any) => {
    const newConfig = { ...config, [key]: value };
    setConfig(newConfig);
    onChange(newConfig);
  };

  return (
    <div className='bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6'>
      <h3 className='text-sm font-bold uppercase tracking-wider text-gray-500'>
        AI Directives
      </h3>

      {/* 1. Toggles */}
      <div className='space-y-3'>
        <label className='flex items-center gap-3 cursor-pointer'>
          <input
            type='checkbox'
            className='accent-blue-600 w-5 h-5'
            checked={config.restore}
            onChange={(e) => update('restore', e.target.checked)}
          />
          <span className='text-gray-700 font-medium'>
            ✨ Generative Restore (Fix Blur)
          </span>
        </label>

        <label className='flex items-center gap-3 cursor-pointer'>
          <input
            type='checkbox'
            className='accent-blue-600 w-5 h-5'
            checked={config.fill}
            onChange={(e) => update('fill', e.target.checked)}
          />
          <span className='text-gray-700 font-medium'>
            🖼️ Generative Fill (Expand Ratio)
          </span>
        </label>
      </div>

      <hr className='border-gray-100' />

      {/* 2. Background Replace */}
      <div className='space-y-2'>
        <label className='text-xs font-bold uppercase text-gray-400'>
          Generative Background
        </label>
        <div className='flex gap-2'>
          <input
            type='text'
            placeholder="e.g. 'Cyberpunk city street at night'"
            className='flex-1 p-2 border border-gray-300 rounded-lg text-sm'
            onChange={(e) => update('bgReplace', e.target.value || null)}
          />
        </div>
      </div>

      {/* 3. Generative Replace (Object Swap) */}
      <div className='space-y-2'>
        <label className='text-xs font-bold uppercase text-gray-400'>
          Generative Replace
        </label>
        <div className='grid grid-cols-2 gap-2'>
          <input
            type='text'
            placeholder="From: e.g. 'Holding a apple'"
            className='p-2 border border-gray-300 rounded-lg text-sm'
            onChange={(e) =>
              update(
                'replace',
                e.target.value
                  ? { ...config.replace, from: e.target.value }
                  : null,
              )
            }
          />
          <input
            type='text'
            placeholder="To: e.g. 'Holding a burger'"
            className='p-2 border border-gray-300 rounded-lg text-sm'
            onChange={(e) =>
              update(
                'replace',
                config.replace
                  ? { ...config.replace, to: e.target.value }
                  : null,
              )
            }
          />
        </div>
      </div>

      {/* 4. Generative Recolor */}
      <div className='space-y-2'>
        <label className='text-xs font-bold uppercase text-gray-400'>
          Generative Recolor
        </label>
        <div className='grid grid-cols-2 gap-2'>
          <input
            type='text'
            placeholder="Item: e.g. 'Dress'"
            className='p-2 border border-gray-300 rounded-lg text-sm'
            onChange={(e) =>
              update(
                'recolor',
                e.target.value
                  ? { ...config.recolor, item: e.target.value }
                  : null,
              )
            }
          />
          <input
            type='text'
            placeholder="Color: e.g. 'Red'"
            className='p-2 border border-gray-300 rounded-lg text-sm'
            onChange={(e) =>
              update(
                'recolor',
                config.recolor
                  ? { ...config.recolor, color: e.target.value }
                  : null,
              )
            }
          />
        </div>
      </div>
    </div>
  );
}
