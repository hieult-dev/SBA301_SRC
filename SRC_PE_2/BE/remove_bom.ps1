$files = Get-ChildItem -Path "src\main\java" -Recurse -Filter *.java

$Utf8NoBomEncoding = New-Object System.Text.UTF8Encoding $False

foreach ($file in $files) {
    # Read the text
    # [IO.File]::ReadAllText handles BOM automatically reading it correctly
    $content = [System.IO.File]::ReadAllText($file.FullName)
    
    # Save it explicitly without BOM
    [System.IO.File]::WriteAllText($file.FullName, $content, $Utf8NoBomEncoding)
    Write-Host "Removed BOM from $($file.Name)"
}
