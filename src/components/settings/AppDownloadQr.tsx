import { Download, ExternalLink, QrCode } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const APK_URL_KEY = "fabrimate-apk-download-url";
const QR_ENDPOINT = "https://api.qrserver.com/v1/create-qr-code/";

function isDownloadUrl(value: string) {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function AppDownloadQr() {
  const [downloadUrl, setDownloadUrl] = useState(() => window.localStorage.getItem(APK_URL_KEY) || "");
  const validUrl = useMemo(() => isDownloadUrl(downloadUrl), [downloadUrl]);
  const qrUrl = validUrl ? `${QR_ENDPOINT}?size=260x260&margin=14&data=${encodeURIComponent(downloadUrl.trim())}` : "";

  const updateUrl = (value: string) => {
    setDownloadUrl(value);
    window.localStorage.setItem(APK_URL_KEY, value);
  };

  return <Card className="premium-card overflow-hidden rounded-[24px]">
    <CardHeader className="border-b border-[var(--line)] bg-[var(--surface-soft)]/70">
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#2c8df0]/10 text-[#2c8df0]"><QrCode className="size-5" /></span>
        <div>
          <Badge className="mb-2 border border-[#2c8df0]/20 bg-[#2c8df0]/10 text-[#1c6cb2]">MOBILE ACCESS</Badge>
          <CardTitle className="text-xl text-[var(--app-text)]">Scan to download the APK</CardTitle>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">Add the hosted FabriMate Circle APK link to create a scannable download QR code for phones and tablets.</p>
        </div>
      </div>
    </CardHeader>
    <CardContent className="grid gap-6 p-5 md:grid-cols-[1fr_220px] md:items-center md:p-7">
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="apk-download-url" className="text-xs text-[var(--app-text)]">APK download URL</Label>
          <Input id="apk-download-url" type="url" value={downloadUrl} onChange={event => updateUrl(event.target.value)} placeholder="https://example.com/fabrimate-circle.apk" className="border-[var(--line)] bg-[var(--surface)] text-[var(--app-text)]" />
          <p className="text-xs leading-5 text-[var(--muted)]">Use a public HTTPS link to the APK file or its download page. The link is saved only in this browser.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild disabled={!validUrl} className="bg-[#2189ed] text-white hover:bg-[#0d65b9]">
            <a href={validUrl ? downloadUrl.trim() : undefined} target="_blank" rel="noreferrer"><Download className="mr-2 size-4" />Download APK</a>
          </Button>
          <Button type="button" variant="outline" disabled={!validUrl} onClick={() => validUrl && window.open(downloadUrl.trim(), "_blank", "noopener,noreferrer")}>
            <ExternalLink className="mr-2 size-4" />Open link
          </Button>
        </div>
      </div>
      <div className="flex min-h-[220px] items-center justify-center rounded-2xl border border-[var(--line)] bg-white p-3 shadow-[0_12px_30px_rgba(16,38,62,.08)]">
        {qrUrl ? <img src={qrUrl} alt="QR code for the FabriMate Circle APK download" className="size-[190px] rounded-lg" loading="lazy" referrerPolicy="no-referrer" /> : <div className="px-4 text-center text-xs leading-5 text-[var(--muted)]"><QrCode className="mx-auto mb-3 size-10 text-[var(--metal)]" /><p>Enter a valid APK URL to generate the QR code.</p></div>}
      </div>
    </CardContent>
  </Card>;
}
