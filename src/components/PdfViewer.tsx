import { useEffect, useRef, useState } from "react";
import pdfjsLib from "../utils/pdf";

interface Props {
  fileUrl: string;
}

export default function PdfViewer({ fileUrl }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const renderPdf = async () => {
      try {
        const canvas = canvasRef.current;

        if (!canvas) return;

        const context = canvas.getContext("2d");

        if (!context) return;

        const loadingTask = pdfjsLib.getDocument({
          url: fileUrl,
        });

        const pdf = await loadingTask.promise;

        const page = await pdf.getPage(1);

        const viewport = page.getViewport({
          scale: 0.82,
        });

        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({
          canvasContext: context,
          viewport,
        }).promise;
      } catch (err) {
        console.error(err);
        setError("Failed to render PDF");
      }
    };

    renderPdf();
  }, [fileUrl]);

  if (error) {
    return (
      <div className="p-8 text-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="flex justify-center overflow-auto">
      <canvas ref={canvasRef} />
    </div>
  );
}