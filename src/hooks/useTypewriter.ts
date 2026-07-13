import { useEffect, useState } from "react";

export function useTypewriter(lines: string[], options?: { speed?: number; startDelay?: number; lineDelay?: number }) {
  const { speed = 45, startDelay = 300, lineDelay = 250 } = options ?? {};
  const [output, setOutput] = useState<string[]>(lines.map(() => ""));
  const [done, setDone] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    const typeLine = (lineIndex: number, charIndex: number) => {
      if (cancelled) return;
      if (lineIndex >= lines.length) {
        setDone(true);
        return;
      }
      const line = lines[lineIndex];
      if (charIndex > line.length) {
        timeouts.push(setTimeout(() => typeLine(lineIndex + 1, 0), lineDelay));
        return;
      }
      setOutput((prev) => {
        const next = [...prev];
        next[lineIndex] = line.slice(0, charIndex);
        return next;
      });
      timeouts.push(setTimeout(() => typeLine(lineIndex, charIndex + 1), speed));
    };

    timeouts.push(setTimeout(() => typeLine(0, 0), startDelay));

    return () => {
      cancelled = true;
      timeouts.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lines.join("|"), speed, startDelay, lineDelay]);

  return { lines: output, done };
}
