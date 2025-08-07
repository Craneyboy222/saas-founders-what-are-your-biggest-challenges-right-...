import { useCallback, useState } from 'react';

export function useClipboard(): [(text: string) => void, boolean] {
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const copyToClipboard = useCallback((text: string) => {
    navigator.clipboard.writeText(text).then(
      () => setIsCopied(true),
      () => setIsCopied(false)
    );
  }, []);

  return [copyToClipboard, isCopied];
}