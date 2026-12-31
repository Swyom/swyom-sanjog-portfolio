import { useState } from 'react';
import { Download, ExternalLink, ZoomIn, ZoomOut } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { assetUrl } from '../../lib/assets';
import { Dialog } from '../ui/Dialog';

const ZOOM_LEVELS = [1, 1.35, 1.75];

export const ResumeDialog = ({ onClose }: { onClose: () => void }) => {
  const [zoom, setZoom] = useState(0);
  const pdf = assetUrl(PROFILE.resumePdf);

  return (
    <Dialog
      title="Resume"
      subtitle={PROFILE.name}
      onClose={onClose}
      actions={
        <>
          <button type="button" className="icon-button" aria-label="Zoom out" disabled={zoom === 0} onClick={() => setZoom(zoom - 1)}>
            <ZoomOut className="size-5 shrink-0" aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-button"
            aria-label="Zoom in"
            disabled={zoom === ZOOM_LEVELS.length - 1}
            onClick={() => setZoom(zoom + 1)}
          >
            <ZoomIn className="size-5 shrink-0" aria-hidden="true" />
          </button>
        </>
      }
    >
      <div className="mb-5 flex flex-wrap gap-3">
        <a href={pdf} download="Swyom_Sanjog_Resume.pdf" className="btn btn-primary">
          <Download className="size-4 shrink-0" aria-hidden="true" />
          Download PDF
        </a>
        <a href={pdf} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
          Open in new tab
        </a>
      </div>
      <div className="overflow-x-auto rounded-lg border border-line" tabIndex={0} role="region" aria-label="Resume preview">
        <picture>
          <source type="image/avif" srcSet={assetUrl('assets/images/resume-preview.avif')} />
          <img
            src={assetUrl('assets/images/resume-preview.webp')}
            width={1300}
            height={1839}
            alt="Resume of Swyom Sanjog (P. Swyom Sanjog). Download the PDF for a text version."
            className="block h-auto max-w-none bg-white"
            style={{ width: `${ZOOM_LEVELS[zoom] * 100}%` }}
          />
        </picture>
      </div>
    </Dialog>
  );
};
