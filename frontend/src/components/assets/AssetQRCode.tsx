import { Download, Printer, QrCode } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";

type AssetQRCodeProps = {
  assetId: string;
  assetTag: string;
  assetName: string;
};

function AssetQRCode({ assetId, assetTag, assetName }: AssetQRCodeProps) {
  const assetUrl = `${window.location.origin}/assets/${assetId}`;
  const canvasId = `asset-qr-${assetId}`;

  function downloadQRCode() {
    const canvas = document.getElementById(
      canvasId,
    ) as HTMLCanvasElement | null;

    if (!canvas) {
      return;
    }

    const downloadLink = document.createElement("a");
    downloadLink.download = `${assetTag}-qr-code.png`;
    downloadLink.href = canvas.toDataURL("image/png");
    downloadLink.click();
  }

  function printQRCode() {
    const canvas = document.getElementById(
      canvasId,
    ) as HTMLCanvasElement | null;

    if (!canvas) {
      return;
    }

    const qrImage = canvas.toDataURL("image/png");

    const printWindow = window.open("", "_blank", "width=600,height=700");

    if (!printWindow) {
      return;
    }

    printWindow.document.write(`
      <!doctype html>
      <html>
        <head>
          <title>${assetTag} QR Label</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              display: flex;
              justify-content: center;
              padding: 40px;
            }

            .label {
              width: 320px;
              border: 2px solid #0f172a;
              border-radius: 12px;
              padding: 24px;
              text-align: center;
            }

            .brand {
              font-size: 20px;
              font-weight: 700;
              margin-bottom: 8px;
            }

            .tag {
              font-size: 18px;
              font-weight: 700;
              margin-top: 16px;
            }

            .name {
              color: #475569;
              margin-top: 6px;
            }

            .instruction {
              color: #64748b;
              font-size: 13px;
              margin-top: 14px;
            }

            img {
              width: 220px;
              height: 220px;
            }
          </style>
        </head>

        <body>
          <div class="label">
            <div class="brand">SchoolFix</div>
            <img src="${qrImage}" alt="Asset QR code" />
            <div class="tag">${assetTag}</div>
            <div class="name">${assetName}</div>
            <div class="instruction">
              Scan to view equipment details and maintenance history.
            </div>
          </div>

          <script>
            window.onload = function () {
              window.print();
            };
          </script>
        </body>
      </html>
    `);

    printWindow.document.close();
  }

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <QrCode className="text-blue-700" size={22} />

        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Asset QR Code
          </h2>

          <p className="text-sm text-slate-500">
            Scan to open this asset record.
          </p>
        </div>
      </div>

      <div className="mt-5 flex justify-center rounded-xl bg-slate-50 p-5">
        <QRCodeCanvas
          id={canvasId}
          value={assetUrl}
          size={220}
          level="H"
          marginSize={2}
          title={`${assetTag} — ${assetName}`}
        />
      </div>

      <div className="mt-4 rounded-lg bg-slate-50 p-3">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          QR destination
        </p>

        <p className="mt-1 break-all text-sm text-slate-700">{assetUrl}</p>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={downloadQRCode}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <Download size={18} />
          Download
        </button>

        <button
          type="button"
          onClick={printQRCode}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-800"
        >
          <Printer size={18} />
          Print Label
        </button>
      </div>
    </article>
  );
}

export default AssetQRCode;
