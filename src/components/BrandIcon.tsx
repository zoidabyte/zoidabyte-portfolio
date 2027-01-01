import { useState } from "react";

type BrandIconProps = {
  name: string;
  slug?: string;
};

export function BrandIcon({ name, slug }: BrandIconProps) {
  const [failed, setFailed] = useState(false);

  if (slug && !failed) {
    return (
      <img
        className="tool-brand-svg"
        src={`https://cdn.simpleicons.org/${slug}/FF5A1F`}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <svg
      className="tool-brand-svg tool-brand-svg--fallback"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={`${name} icon`}
    >
      {name === "Sensor integration" ? (
        <>
          <rect x="6" y="6" width="12" height="12" rx="1" />
          <path d="M9 2.8v3M15 2.8v3M9 18.2v3M15 18.2v3M2.8 9h3M2.8 15h3M18.2 9h3M18.2 15h3M9 9h6v6H9z" />
        </>
      ) : name === "Firestore" ? (
        <>
          <ellipse cx="12" cy="5" rx="7.5" ry="2.8" />
          <path d="M4.5 5v6.5c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8V5M4.5 11.5V19c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8v-7.5M4.5 15.2c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8" />
        </>
      ) : (
        <>
          <path d="M12 3.2 19.7 7.6v8.8L12 20.8 4.3 16.4V7.6L12 3.2Z" />
          <path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 12.2v8.2" />
        </>
      )}
    </svg>
  );
}
