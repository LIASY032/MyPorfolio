import Image from 'next/image';
import React from 'react';

export interface UnicornStat {
  label: string;
  value: string;
}

interface UnicornCardProps {
  title: string;
  code?: string;
  imageSrc?: string;
  imageAlt?: string;
  stats?: UnicornStat[];
  className?: string;
  children?: React.ReactNode;
}

export default function UnicornCard({
  title,
  code,
  imageSrc,
  imageAlt = '',
  stats,
  className,
  children,
}: UnicornCardProps) {
  const baseClass = 'relative bg-white border-2 border-gray-300 rounded-xl shadow-[0_0_20px_#00f0ff] overflow-hidden p-4 font-mono text-gray-800';
  const finalClassName = `${baseClass} ${className ? className : 'w-[320px]'}`.trim();

  const displayedStats = stats?.slice(0, 4);

  return (
    <div className={finalClassName}>
      <div className="flex justify-between items-center border-b border-gray-300 pb-2 mb-2">
        <h2 className="text-lg font-bold tracking-wider text-gray-700">{title}</h2>
        {code ? <span className="text-sm text-cyan-500">{code}</span> : null}
      </div>

      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={imageAlt || title}
          width={640}
          height={360}
          className="w-full rounded-md border border-gray-200 shadow-[0_0_12px_#00ffff80]"
        />
      ) : null}

      {children ? (
        <div className="mt-3 text-sm text-gray-700">{children}</div>
      ) : null}

      {displayedStats && displayedStats.length > 0 ? (
        <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
          {displayedStats.map((s) => (
            <div key={`${s.label}-${s.value}`} className="bg-gray-100 p-2 rounded border border-cyan-200 shadow-inner">
              <p className="text-gray-500">{s.label}</p>
              <p className="text-cyan-600 font-bold">{s.value}</p>
            </div>
          ))}
        </div>
      ) : null}

      <div className="mt-4 h-1 w-full bg-cyan-300 shadow-[0_0_8px_#00ffff]" />
    </div>
  );
}


