# Script chuyển đổi phiên bản Java
# Sử dụng: .\switch-java.ps1 [8|11|17]

param(
    [Parameter(Mandatory=$true)]
    [ValidateSet("8", "11", "17")]
    [string]$Version
)

Write-Host "Đang chuyển đổi sang Java $Version..." -ForegroundColor Green

switch ($Version) {
    "8" {
        $env:JAVA_HOME = "C:\Program Files\Java\jdk1.8.0_211"
        $env:PATH = "C:\Program Files\Java\jdk1.8.0_211\bin;$env:PATH"
        Write-Host "Đã chuyển sang Java 8" -ForegroundColor Yellow
    }
    "11" {
        $env:JAVA_HOME = "C:\Program Files\Microsoft\jdk-11.0.16.101-hotspot"
        $env:PATH = "C:\Program Files\Microsoft\jdk-11.0.16.101-hotspot\bin;$env:PATH"
        Write-Host "Đã chuyển sang Java 11" -ForegroundColor Yellow
    }
    "17" {
        $env:JAVA_HOME = "C:\Program Files\Java\jdk-17"
        $env:PATH = "C:\Program Files\Java\jdk-17\bin;$env:PATH"
        Write-Host "Đã chuyển sang Java 17" -ForegroundColor Yellow
    }
}

Write-Host "Kiểm tra phiên bản Java hiện tại:" -ForegroundColor Cyan
java -version

Write-Host "`nJAVA_HOME: $env:JAVA_HOME" -ForegroundColor Cyan
Write-Host "Để áp dụng thay đổi vĩnh viễn, hãy cập nhật biến môi trường hệ thống." -ForegroundColor Yellow