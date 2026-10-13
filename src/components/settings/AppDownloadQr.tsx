import { Download, ExternalLink, QrCode } from "lucide-react";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const APK_URL_KEY = "fabrimate-apk-download-url";
const QR_ENDPOINT = "https://api.qrserver.com/v1/create-qr-code/";

function isAccessUrl(value: string) {
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function AppDownloadQr() {
  const appUrl = window.location.origin;
  const [apkUrl, setApkUrl] = useState(() => window.localStorage.getItem(APK_URL_KEY) || "");
  const customUrlIsValid = useMemo(() => isAccessUrl(apkUrl), [apkUrl]);
  const accessUrl = customUrlIsValid ? apkUrl.trim() : appUrl;
  const qrUrl = `${QR_ENDPOINT}?size=260x260&margin=14&data=${encodeURIComponent(accessUrl)}`;
  const hasHostedApk = customUrlIsValid && apkUrl.trim() !== appUrl;

  const updateUrl = (value: string) => {
    setApkUrl(value);
    window.localStorage.setItem(APK_URL_KEY, value);
  };

  return <Card className="premium-card overflow-hidden rounded-[24px]">
    <CardHeader className="border-b border-[var(--line)] bg-[var(--surface-soft)]/70">
      <div className="flex items-start gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#2c8df0]/10 text-[#2c8df0]"><QrCode className="size-5" /></span>
        <div>
          <Badge className="mb-2 border border-[#2c8df0]/20 bg-[#2c8df0]/10 text-[#1c6cb2]">MOBILE ACCESS</Badge>
          <CardTitle className="text-xl text-[var(--app-text)]">Scan to access FabriMate Circle</CardTitle>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">The QR code opens this installable web app now. Add a hosted APK link when you have one to turn it into a direct APK download QR.</p>
        </div>
      </div>
    </CardHeader>
    <CardContent className="grid gap-6 p-5 md:grid-cols-[1fr_220px] md:items-center md:p-7">
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="apk-download-url" className="text-xs text-[var(--app-text)]">APK or app access URL</Label>
          <Input id="apk-download-url" type="url" value={apkUrl} onChange={event => updateUrl(event.target.value)} placeholder="https://example.com/fabrimate-circle.apk" className="border-[var(--line)] bg-[var(--surface)] text-[var(--app-text)]" />
          <p className="text-xs leading-5 text-[var(--muted)]">Leave this blank to use the current app URL. Add a public HTTPS APK link or download page whenever it is hosted.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild className="bg-[#2189ed] text-white hover:bg-[#0d65b9]">
            <a href={accessUrl} target="_blank" rel="noreferrer"><Download className="mr-2 size-4" />{hasHostedApk ? "Download APK" : "Open installable app"}</a>
          </Button>
          {hasHostedApk && <Button type="button" variant="outline" onClick={() => window.open(accessUrl, "_blank", "noopener,noreferrer")}>
            <ExternalLink className="mr-2 size-4" />Open link
          </Button>}
        </div>
      </div>
      <div className="flex min-h-[220px] items-center justify-center rounded-2xl border border-[var(--line)] bg-white p-3 shadow-[0_12px_30px_rgba(16,38,62,.08)]">
        <img src={qrUrl} alt="QR code for FabriMate Circle app access" className="size-[190px] rounded-lg" loading="lazy" referrerPolicy="no-referrer" />
      </div>
    </CardContent>
  </Card>;
}
