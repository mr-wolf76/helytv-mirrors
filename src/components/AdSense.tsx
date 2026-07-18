import React, { useEffect, useRef } from 'react';

interface AdSenseProps {
  slot: string;
}

export function AdSense({ slot }: AdSenseProps) {
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    // Only push if the ad hasn't been initialized yet
    if (adRef.current && !adRef.current.hasAttribute('data-adsbygoogle-status')) {
      try {
        // @ts-ignore
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.error('AdSense error', e);
      }
    }
  }, []);

  return (
    <ins
      ref={adRef}
      className="adsbygoogle"
      style={{ display: 'block', width: '100%' }}
      data-ad-client="ca-pub-7750692613356871"
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
