import { ExternalLink } from 'lucide-react';
import { assetUrl } from '../../lib/assets';
import type { Certificate } from '../../types';
import { Dialog } from '../ui/Dialog';

export const CertificateDialog = ({ certificate, onClose }: { certificate: Certificate; onClose: () => void }) => {
  const image = assetUrl(`assets/certificates/${certificate.image}.webp`);
  return (
    <Dialog title={certificate.title} subtitle={`${certificate.issuer}, ${certificate.date}`} onClose={onClose}>
      <img
        src={image}
        width={certificate.width}
        height={certificate.height}
        alt={`${certificate.title} certificate from ${certificate.issuer}`}
        className="mx-auto h-auto max-h-[65dvh] w-auto max-w-full rounded-lg border border-line"
      />
      <a href={image} target="_blank" rel="noopener noreferrer" className="btn btn-secondary mt-6">
        <ExternalLink className="size-4 shrink-0" aria-hidden="true" />
        Open full image
      </a>
    </Dialog>
  );
};
