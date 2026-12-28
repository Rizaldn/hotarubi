param(
  [string]$Ver = "v1"
)
Add-Type -AssemblyName System.Drawing

$outDir = "c:\Users\Lenovo\Animasi\build\storyboard"
$rawDir = Join-Path $outDir "${Ver}_raw"
$outPng = Join-Path $outDir "${Ver}.png"

$frames = @(
  @{ n = "#01"; t = "00:04"; cam = "dolly masuk (CU)";     dlg = "Sekali saja menyentuhnya, dia menghilang selamanya." },
  @{ n = "#02"; t = "00:18"; cam = "dolly masuk (WS)";     dlg = "Ia memasuki hutan tempat tinggal para roh." },
  @{ n = "#03"; t = "00:28"; cam = "pan pelan (MS)";       dlg = "Kakek? Ada orang di sini?" },
  @{ n = "#04"; t = "00:44"; cam = "dolly cepat (MS)";     dlg = "Hei, berhenti! Jangan sentuh aku." },
  @{ n = "#05"; t = "00:56"; cam = "crane naik (MS)";      dlg = "Gin manusia yang sejak bayi ditinggalkan di hutan." },
  @{ n = "#06"; t = "01:12"; cam = "orbit pelan (MS)";     dlg = "Gin! Besok aku datang lagi, ya!" },
  @{ n = "#07"; t = "01:26"; cam = "dolly mundur (WS)";    dlg = "Aku pasti kembali tahun depan. Tunggu aku, ya." },
  @{ n = "#08"; t = "01:42"; cam = "dolly samping (MS)";   dlg = "Hotaru tumbuh remaja, Gin tetap sama." },
  @{ n = "#09"; t = "01:55"; cam = "dolly masuk (MS)";     dlg = "Setiap mau pulang, aku ingin bertemu lagi." },
  @{ n = "#10"; t = "02:05"; cam = "creep halus (CU)";     dlg = "Semakin besar perasaannya, makin menyakitkan." },
  @{ n = "#11"; t = "02:16"; cam = "dolly ikuti (CU)";     dlg = "Mereka memakai seutas kain saat berjalan bersama." },
  @{ n = "#12"; t = "02:28"; cam = "dolly mundur (MS)";    dlg = "Andai saja aku bisa menggenggam tanganmu." },
  @{ n = "#13"; t = "02:42"; cam = "dolly masuk (WS)";     dlg = "Suatu malam, Gin mengajak Hotaru ke festival roh." },
  @{ n = "#14"; t = "02:50"; cam = "dolly samping (MS)";   dlg = "Malam ini indah banget, Gin." },
  @{ n = "#15"; t = "02:57"; cam = "crane naik (WS)";      dlg = "Malam itu adalah malam terakhir mereka bersama." }
)

$actTitles = @(
  "BABAK 1  ·  Aturan & Pertemuan Pertama (00:00 - 01:05)",
  "BABAK 2  ·  Janji Musim Panas & Tumbuh Dewasa (01:05 - 02:10)",
  "BABAK 3  ·  Jarak Seutas Kain & Malam Festival (02:10 - 03:00)"
)

$cols = 5; $rows = 3
$imgW = 360; $imgH = 640   # 9:16 crisp scaled from 540x960
$capH = 128
$pad = 16
$headerH = 84
$actH = 44

$cellW = $imgW
$cellH = $imgH + $capH
$totalW = $pad + $cols * ($cellW + $pad)
$totalH = $headerH + $rows * ($actH + $cellH + $pad) + $pad

$bmp = New-Object System.Drawing.Bitmap([int]$totalW, [int]$totalH)
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias

$bBg     = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(24, 22, 28))
$bHead   = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(36, 30, 42))
$bAct    = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(48, 40, 56))
$bCard   = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(34, 31, 40))
$bWhite  = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$bGold   = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(242, 200, 108))
$bCyan   = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(148, 214, 232))
$bDlg    = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(232, 228, 236))
$pBorder = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(84, 74, 96), 2)

$fTitle = New-Object System.Drawing.Font("Segoe UI", 24, [System.Drawing.FontStyle]::Bold)
$fSub   = New-Object System.Drawing.Font("Segoe UI", 14, [System.Drawing.FontStyle]::Regular)
$fAct   = New-Object System.Drawing.Font("Segoe UI", 14, [System.Drawing.FontStyle]::Bold)
$fMeta  = New-Object System.Drawing.Font("Segoe UI", 12, [System.Drawing.FontStyle]::Bold)
$fCam   = New-Object System.Drawing.Font("Segoe UI", 11, [System.Drawing.FontStyle]::Regular)
$fDlg   = New-Object System.Drawing.Font("Segoe UI", 11, [System.Drawing.FontStyle]::Italic)

$g.FillRectangle($bBg, 0, 0, $totalW, $totalH)
$g.FillRectangle($bHead, 0, 0, $totalW, $headerH)
$g.DrawString("STORYBOARD EPISODE 1  ·  Gadis yang Tak Boleh Memeluknya", $fTitle, $bWhite, 22, 16)
$g.DrawString("Hotarubi no Mori e  |  15 Frame (3 Babak x 5 Kolom)  |  Still 540x960 Engine Asli  |  Versi: $Ver", $fSub, $bGold, 24, 54)

for ($r = 0; $r -lt $rows; $r++) {
  $rowTop = $headerH + $pad + $r * ($actH + $cellH + $pad)
  $g.FillRectangle($bAct, $pad, $rowTop, ($totalW - 2 * $pad), ($actH - 6))
  $g.DrawString($actTitles[$r], $fAct, $bGold, ($pad + 14), ($rowTop + 8))

  for ($c = 0; $c -lt $cols; $c++) {
    $idx = $r * $cols + $c
    $fr = $frames[$idx]
    $x = $pad + $c * ($cellW + $pad)
    $y = $rowTop + $actH

    $g.FillRectangle($bCard, $x, $y, $cellW, $cellH)
    $fp = Join-Path $rawDir ("f{0:D2}.png" -f ($idx + 1))
    if (Test-Path $fp) {
      $src = [System.Drawing.Image]::FromFile($fp)
      $g.DrawImage($src, $x, $y, $imgW, $imgH)
      $src.Dispose()
    }
    $g.DrawRectangle($pBorder, $x, $y, $cellW, $cellH)

    $cy = $y + $imgH + 8
    $g.DrawString("$($fr.n)  |  $($fr.t)", $fMeta, $bGold, ($x + 10), $cy)
    $g.DrawString("Kamera: $($fr.cam)", $fCam, $bCyan, ($x + 10), ($cy + 24))
    $dlgRect = New-Object System.Drawing.RectangleF(([float]($x + 10)), ([float]($cy + 48)), ([float]($cellW - 20)), ([float]74))
    $g.DrawString("`"$($fr.dlg)`"", $fDlg, $bDlg, $dlgRect)
  }
}

$g.Dispose()
$bmp.Save($outPng, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()
Write-Output "wrote $outPng"
