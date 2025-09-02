'use client';

import { useCleanupBrowserAttributes } from '../utils/browserCleanup';

export default function BrowserCleanupComponent() {
  useCleanupBrowserAttributes();
  return null;
}
