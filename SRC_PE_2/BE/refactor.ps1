$files = Get-ChildItem -Path "src\main\java" -Recurse -Filter *.java

foreach ($file in $files) {
    # Read file content
    $content = Get-Content $file.FullName -Raw

    # 1. Replace "ShoesCategory" -> "ProductCategory"
    $content = $content -replace 'ShoesCategory', 'ProductCategory'
    $content = $content -replace 'shoesCategory', 'productCategory'
    $content = $content -replace 'SHOES_CATEGORY', 'PRODUCT_CATEGORY'

    # 2. Replace "Shoes" -> "Product"
    $content = $content -replace 'Shoes', 'Product'
    $content = $content -replace 'shoes', 'product'
    $content = $content -replace 'SHOES', 'PRODUCT'

    # Write file content back
    Set-Content -Path $file.FullName -Value $content -Encoding UTF8
    Write-Host "Replaced content in: $($file.Name)"
}

# Rename files
foreach ($file in $files) {
    if ($file.Name -match 'Shoes') {
        $newName = $file.Name -replace 'Shoes', 'Product'
        Rename-Item -Path $file.FullName -NewName $newName
        Write-Host "Renamed: $($file.Name) -> $newName"
    }
}
