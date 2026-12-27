Add-Type -AssemblyName System.Drawing

$outDir = "c:\Users\Lenovo\Animasi\build\castsheet"
$rawDir = Join-Path $outDir "raw"

$cast = @(
  @{ id = "gin";           name = "Gin";             role = "Pemuda bertopeng rubah putih (skala 1.0)"; prop = "prop: kain";   never = @("angry") },
  @{ id = "hotaru";        name = "Hotaru (Kecil)";  role = "Gadis kecil ceria (skala 0.68)";           prop = "lipat tangan"; never = @("smug") },
  @{ id = "hotaru_remaja"; name = "Hotaru (Remaja)"; role = "Remaja ber-yukata sakura (skala 0.90)";    prop = "prop: kipas";  never = @("angry", "smug") },
  @{ id = "anak_kecil";    name = "Anak Kecil";      role = "Anak manusia di festival (skala 0.64)";    prop = "lipat tangan"; never = @("angry", "smug") }
)

$labels = @("depan", "3/4", "samping", "belakang", "senang", "tertawa", "marah", "sedih", "kaget", "cemas", "menunjuk", "prop")
$exMap  = @{ 4 = "happy"; 5 = "laugh"; 6 = "angry"; 7 = "sad"; 8 = "surprised"; 9 = "worried"; 10 = "smug" }

$cellW = 270; $cellH = 410; $pad = 4; $headH = 66; $cols = 6; $rows = 2
$sheetW = $cols * $cellW + ($cols + 1) * $pad
$sheetH = $headH + $rows * $cellH + ($rows + 1) * $pad

$fontTitle = New-Object System.Drawing.Font("Segoe UI", 20, [System.Drawing.FontStyle]::Bold)
$fontRole  = New-Object System.Drawing.Font("Segoe UI", 13, [System.Drawing.FontStyle]::Regular)
$fontId    = New-Object System.Drawing.Font("Segoe UI", 16, [System.Drawing.FontStyle]::Bold)
$fontLbl   = New-Object System.Drawing.Font("Segoe UI", 12, [System.Drawing.FontStyle]::Bold)

$brushBg    = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(200, 192, 176))
$brushHead  = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(42, 32, 38))
$brushWhite = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::White)
$brushSub   = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(214, 204, 210))
$brushGold  = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(232, 192, 96))
$brushPill  = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(220, 255, 255, 255))
$brushDark  = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(42, 32, 38))
$brushRed   = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(192, 40, 40))

$sfCenter = New-Object System.Drawing.StringFormat
$sfCenter.Alignment = [System.Drawing.StringAlignment]::Center
$sfCenter.LineAlignment = [System.Drawing.StringAlignment]::Center

$sfRight = New-Object System.Drawing.StringFormat
$sfRight.Alignment = [System.Drawing.StringAlignment]::Far
$sfRight.LineAlignment = [System.Drawing.StringAlignment]::Center

$sheetBitmaps = @()

for ($ci = 0; $ci -lt $cast.Count; $ci++) {
  $ch = $cast[$ci]
  $bmp = New-Object System.Drawing.Bitmap($sheetW, $sheetH)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias

  $g.FillRectangle($brushBg, 0, 0, $sheetW, $sheetH)
  $g.FillRectangle($brushHead, 0, 0, $sheetW, $headH)
  $g.DrawString($ch.name, $fontTitle, $brushWhite, 18, 14)
  $nameSize = $g.MeasureString($ch.name, $fontTitle)
  $g.DrawString("  ·  " + $ch.role, $fontRole, $brushSub, 18 + $nameSize.Width, 21)
  $g.DrawString($ch.id, $fontId, $brushGold, (New-Object System.Drawing.RectangleF(0, 0, ([float]($sheetW - 18)), ([float]$headH))), $sfRight)

  for ($p = 0; $p -lt 12; $p++) {
    $idx = $ci * 12 + $p
    $fp = Join-Path $rawDir ("f{0:D4}.png" -f $idx)
    $src = [System.Drawing.Image]::FromFile($fp)

    $col = $p % $cols
    $row = [math]::Floor($p / $cols)
    $dx = $pad + $col * ($cellW + $pad)
    $dy = $headH + $pad + $row * ($cellH + $pad)

    # Crop 540x820 from y=60 and draw into 270x410
    $srcRect = New-Object System.Drawing.Rectangle(0, 60, 540, 820)
    $dstRect = New-Object System.Drawing.Rectangle($dx, $dy, $cellW, $cellH)
    $g.DrawImage($src, $dstRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
    $src.Dispose()

    $baseLbl = if ($p -eq 11) { $ch.prop } else { $labels[$p] }
    $ex = $exMap[$p]
    $bad = ($null -ne $ex) -and ($ch.never -contains $ex)
    $lbl = if ($bad) { "$baseLbl (dilarang)" } else { $baseLbl }

    $sz = $g.MeasureString($lbl, $fontLbl)
    $pw = [int]$sz.Width + 14
    $ph = [int]$sz.Height + 4
    $px = $dx + [int](($cellW - $pw) / 2)
    $py = $dy + $cellH - $ph - 8
    $g.FillRectangle($brushPill, $px, $py, $pw, $ph)
    $lblBrush = if ($bad) { $brushRed } else { $brushDark }
    $g.DrawString($lbl, $fontLbl, $lblBrush, (New-Object System.Drawing.RectangleF($px, $py, $pw, $ph)), $sfCenter)
  }

  $g.Dispose()
  $outPng = Join-Path $outDir ($ch.id + ".png")
  $bmp.Save($outPng, [System.Drawing.Imaging.ImageFormat]::Png)
  Write-Output "wrote $outPng"
  $sheetBitmaps += $bmp
}

# Stitch ALL.png
$allH = [int]($sheetH * $cast.Count)
$allBmp = New-Object System.Drawing.Bitmap([int]$sheetW, $allH)
$ag = [System.Drawing.Graphics]::FromImage($allBmp)
for ($i = 0; $i -lt $sheetBitmaps.Count; $i++) {
  $ag.DrawImage($sheetBitmaps[$i], 0, $i * $sheetH)
  $sheetBitmaps[$i].Dispose()
}
$ag.Dispose()
$allPng = Join-Path $outDir "ALL.png"
$allBmp.Save($allPng, [System.Drawing.Imaging.ImageFormat]::Png)
$allBmp.Dispose()
Write-Output "wrote $allPng"
