'use client';

import { buttonClass } from '@/components/Button';
import { DownloadIcon } from '@/components/Icons';
import Magnetic from '@/components/Magnetic';

export default function PrintButton({ label }: { label: string }) {
  return (
    <Magnetic>
      <button type="button" onClick={() => window.print()} className={buttonClass.primary}>
        <span className="pl-2">{label}</span>
        <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-white transition-transform duration-300 group-hover:translate-y-0.5 group-hover:scale-110">
          <DownloadIcon />
        </span>
      </button>
    </Magnetic>
  );
}
