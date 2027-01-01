# Samuel OS - Apagado de la computadora (Fase 115)
# Lo abre el boton "Apagar" de la app (direccion samuel-apagar://apagar).
# Muestra una cuenta regresiva de 20 segundos con un boton grande para CANCELAR.
param([string]$url = '')

# Seguridad: solo responde al pedido exacto de la app. Cualquier otra cosa se ignora.
if ($url -notlike 'samuel-apagar://apagar*') { exit }

Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
[System.Windows.Forms.Application]::EnableVisualStyles()

$script:segundos = 20
$centro = [System.Drawing.ContentAlignment]::MiddleCenter
$negrita = [System.Drawing.FontStyle]::Bold

$script:form = New-Object System.Windows.Forms.Form
$script:form.Text = 'Samuel OS'
$script:form.StartPosition = 'CenterScreen'
$script:form.ClientSize = New-Object System.Drawing.Size(640, 360)
$script:form.FormBorderStyle = 'FixedDialog'
$script:form.ControlBox = $false
$script:form.TopMost = $true
$script:form.BackColor = [System.Drawing.Color]::FromArgb(237, 233, 254)

$lblTitulo = New-Object System.Windows.Forms.Label
$lblTitulo.Text = 'Hasta luego, Samuel!'
$lblTitulo.Font = New-Object System.Drawing.Font('Segoe UI', 26, $negrita)
$lblTitulo.ForeColor = [System.Drawing.Color]::FromArgb(49, 46, 129)
$lblTitulo.SetBounds(0, 20, 640, 60)
$lblTitulo.TextAlign = $centro

$script:lblCuenta = New-Object System.Windows.Forms.Label
$script:lblCuenta.Text = "$($script:segundos)"
$script:lblCuenta.Font = New-Object System.Drawing.Font('Segoe UI', 64, $negrita)
$script:lblCuenta.ForeColor = [System.Drawing.Color]::FromArgb(220, 38, 38)
$script:lblCuenta.SetBounds(0, 85, 640, 110)
$script:lblCuenta.TextAlign = $centro

$lblSub = New-Object System.Windows.Forms.Label
$lblSub.Text = 'segundos para apagar la computadora'
$lblSub.Font = New-Object System.Drawing.Font('Segoe UI', 14, $negrita)
$lblSub.ForeColor = [System.Drawing.Color]::FromArgb(71, 85, 105)
$lblSub.SetBounds(0, 195, 640, 35)
$lblSub.TextAlign = $centro

$btn = New-Object System.Windows.Forms.Button
$btn.Text = 'NO APAGAR'
$btn.Font = New-Object System.Drawing.Font('Segoe UI', 20, $negrita)
$btn.BackColor = [System.Drawing.Color]::FromArgb(34, 197, 94)
$btn.ForeColor = [System.Drawing.Color]::White
$btn.FlatStyle = 'Flat'
$btn.FlatAppearance.BorderSize = 0
$btn.SetBounds(170, 250, 300, 75)
$btn.Cursor = [System.Windows.Forms.Cursors]::Hand

$script:timer = New-Object System.Windows.Forms.Timer
$script:timer.Interval = 1000

$script:timer.Add_Tick({
    $script:segundos--
    if ($script:segundos -le 0) {
        $script:timer.Stop()
        Start-Process -FilePath 'shutdown.exe' -ArgumentList '/s', '/t', '3', '/c', 'Samuel OS' -WindowStyle Hidden
        $script:form.Close()
    } else {
        $script:lblCuenta.Text = "$($script:segundos)"
    }
})

$btn.Add_Click({
    $script:timer.Stop()
    $script:form.Close()
})

$script:form.Controls.AddRange(@($lblTitulo, $script:lblCuenta, $lblSub, $btn))
$script:form.Add_Shown({ $script:form.Activate() })
$script:timer.Start()
[void]$script:form.ShowDialog()
