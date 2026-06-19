import { useEffect, useState } from "react";
import mammoth from "mammoth";

interface Props {
  fileUrl: string;
}

export default function DocxViewer({
  fileUrl,
}: Props) {
  const [html, setHtml] = useState("");

  useEffect(() => {
    const loadDoc = async () => {
      const response = await fetch(fileUrl);
      const arrayBuffer =
        await response.arrayBuffer();

      const result =
        await mammoth.convertToHtml({
          arrayBuffer,
        });

      setHtml(result.value);
    };

    loadDoc();
  }, [fileUrl]);

  return (
    <div
      className="prose max-w-none bg-white p-6"
      dangerouslySetInnerHTML={{
        __html: html,
      }}
    />
  );
}