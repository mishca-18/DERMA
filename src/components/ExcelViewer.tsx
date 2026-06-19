import { useEffect, useState } from "react";
import * as XLSX from "xlsx";

interface Props {
  fileUrl: string;
}

export default function ExcelViewer({
  fileUrl,
}: Props) {
  const [rows, setRows] = useState<any[]>([]);

  useEffect(() => {
    const loadExcel = async () => {
      const response = await fetch(fileUrl);

      const buffer =
        await response.arrayBuffer();

      const workbook =
        XLSX.read(buffer);

      const sheet =
        workbook.Sheets[
          workbook.SheetNames[0]
        ];

      setRows(
        XLSX.utils.sheet_to_json(
          sheet,
          { header: 1 }
        )
      );
    };

    loadExcel();
  }, [fileUrl]);

  return (
    <table className="min-w-full border">
      <tbody>
        {rows.map((row: any, i) => (
          <tr key={i}>
            {row.map(
              (
                cell: any,
                j: number
              ) => (
                <td
                  key={j}
                  className="border p-2"
                >
                  {cell}
                </td>
              )
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}