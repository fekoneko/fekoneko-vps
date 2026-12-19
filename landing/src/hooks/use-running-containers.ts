import { useEffect, useRef, useState } from "react";

export const useRunningContainers = () => {
  const wsRef = useRef<WebSocket | null>(null);
  const [runningContainers, setRunningContainers] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    let ws: WebSocket;

    const connect = async () => {
      ws = new WebSocket("/ws");
      wsRef.current = ws;

      const handleClose = () => {
        if (controller.signal.aborted) return;
        ws.removeEventListener("message", handleMessage);
        setTimeout(connect, 3000);
      };

      const handleMessage = (e: MessageEvent) => {
        if (controller.signal.aborted) return;
        setRunningContainers(e.data);
      };

      ws.addEventListener("close", handleClose, { once: true });
      ws.addEventListener("message", handleMessage);
    };
    connect();

    return () => {
      ws?.close();
      controller.abort();
    };
  }, []);

  return runningContainers;
};
