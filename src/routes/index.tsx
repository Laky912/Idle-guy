import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const forward = (type: "keydown" | "keyup") => (event: KeyboardEvent) => {
      const win = frame?.contentWindow;
      if (!win) return;
      const code = event.code;
      if (
        code === "Space" ||
        code === "Enter" ||
        code === "KeyW" ||
        code === "KeyS" ||
        code.startsWith("Arrow")
      ) {
        event.preventDefault();
      }
      const KeyEvent = win.KeyboardEvent;
      win.dispatchEvent(
        new KeyEvent(type, {
          code,
          key: event.key,
          repeat: event.repeat,
          bubbles: true,
          cancelable: true,
        }),
      );
    };
    const onDown = forward("keydown");
    const onUp = forward("keyup");
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    const focusFrame = () => frame?.focus();
    frame?.addEventListener("load", focusFrame);
    focusFrame();
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      frame?.removeEventListener("load", focusFrame);
    };
  }, []);

  return (
    <iframe
      ref={frameRef}
      className="game-frame"
      title="Endless Runner"
      src="/endless-runner.html"
      tabIndex={0}
    />
  );
}
