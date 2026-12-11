import { useEffect } from 'react';

export default function WebsiteLoader() {
  useEffect(() => {
    window.__cscLoaderAppReady?.();
  }, []);

  return null;
}
