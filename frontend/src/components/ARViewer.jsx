'use client';

import '@google/model-viewer';
import { Box, ScanSearch } from 'lucide-react';

function getIosSource(product = {}) {
  return product.iosSrc || product.iosModel || product.usdzUrl || product.usdz || '';
}

function getGlbSource(product = {}) {
  return product.model3d || product.modelUrl || product.glbUrl || '';
}

export default function ARViewer({ product, posterUrl, altText }) {
  const glbSource = getGlbSource(product);
  const iosSource = getIosSource(product);

  if (!glbSource) {
    return (
      <div className="flex h-[420px] items-center justify-center rounded-[1.75rem] bg-[#f6f1ea] text-center text-sm text-slate-500">
        3D asset is not available for this product yet.
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] bg-[radial-gradient(circle_at_top,#fff7eb,transparent_48%),linear-gradient(180deg,#fbf7f1_0%,#f1ebe3_100%)]">
      <model-viewer
        src={glbSource}
        ios-src={iosSource || undefined}
        alt={altText || 'A 3D model of a gift'}
        ar
        ar-modes="webxr scene-viewer quick-look"
        ar-scale="fixed"
        ar-placement="floor"
        camera-controls
        touch-action="pan-y"
        interaction-prompt="auto"
        loading="eager"
        reveal="interaction"
        shadow-intensity="1.1"
        shadow-softness="0.8"
        environment-image="neutral"
        exposure="1"
        scale="1 1 1"
        poster={posterUrl}
        style={{ width: '100%', height: '420px', backgroundColor: 'transparent' }}
      >
        <button
          slot="ar-button"
          className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#16253E] px-6 py-3 text-sm font-black text-white shadow-[0_14px_40px_rgba(22,37,62,0.24)]"
        >
          <ScanSearch size={18} />
          Place in Your Space
        </button>
      </model-viewer>

      <div className="pointer-events-none absolute left-5 top-5 rounded-2xl bg-white/90 px-4 py-3 shadow-sm backdrop-blur">
        <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.16em] text-[#8b6b40]">
          <Box size={14} />
          True Scale AR
        </div>
        <p className="mt-1 max-w-[14rem] text-xs text-slate-500">
          Launch WebXR or Quick Look to place this gift at life size on the floor.
        </p>
      </div>
    </div>
  );
}
