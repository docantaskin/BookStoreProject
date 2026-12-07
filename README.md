# BookStore

[ABP Framework](https://abp.io) ile geliştirilmiş **kitap ve yazar yönetimi** uygulaması. ABP'nin "Book Store" öğreticisi temel alınarak oluşturulmuş, **.NET 9** arka uç ve **Angular 20** arayüzünden oluşur.

> Çözüm ve ad alanı adları (`Acme.BookStore`) ABP şablonundan gelen varsayılan addır.

## Özellikler

- **Kitap yönetimi:** Kitap ekleme, düzenleme, silme ve listeleme (ad, tür, yayın tarihi, fiyat, yazar).
- **Yazar yönetimi:** Yazar kayıtları; kitaplar bir yazara bağlanır.
- **İzin tabanlı yetkilendirme:** Kitap ve yazar işlemleri için ayrı `Create`, `Edit`, `Delete` izinleri.
- **Kimlik doğrulama:** ABP Account modülü ve OpenIddict.
- **Katmanlı mimari (DDD):** Domain, Application, EntityFrameworkCore, HttpApi katmanları ayrı projelerdedir.
- **Testler:** Application, Domain ve EntityFrameworkCore için xUnit test projeleri.

## Teknolojiler

| Katman | Teknoloji |
|---|---|
| Arka uç | .NET 9, ABP Framework 9.3.2, Entity Framework Core |
| Veri tabanı | PostgreSQL |
| Arayüz | Angular 20, ABP Angular paketleri |

## Çalıştırma

**Gereksinimler:** [.NET 9 SDK](https://dotnet.microsoft.com/download/dotnet), [Node.js 18 veya 20](https://nodejs.org), [ABP CLI](https://abp.io/docs/latest/cli) ve yerelde çalışan bir PostgreSQL.

1. **Bağlantı dizesini kontrol edin.** `src/Acme.BookStore.DbMigrator/appsettings.json` ve `src/Acme.BookStore.HttpApi.Host/appsettings.json` içindeki `ConnectionStrings` değerini kendi PostgreSQL ayarlarınıza göre düzenleyin.
2. **İstemci kütüphanelerini kurun:**
   ```bash
   abp install-libs
   ```
3. **Veri tabanını oluşturun:**
   ```bash
   dotnet run --project src/Acme.BookStore.DbMigrator
   ```
4. **API'yi başlatın:**
   ```bash
   dotnet run --project src/Acme.BookStore.HttpApi.Host
   ```
5. **Angular arayüzünü başlatın:**
   ```bash
   cd angular
   npm install
   npm start
   ```

## Testler

```bash
dotnet test
```

## Güvenlik notları

- Depodaki `appsettings.json` dosyalarında yalnızca **yerel geliştirme** için bir varsayılan bağlantı dizesi vardır. Gerçek bir ortamda parolayı repoya yazmayın; `dotnet user-secrets` veya ortam değişkenleri kullanın.
- Üretimde OpenIddict için gerçek bir imzalama sertifikası (`openiddict.pfx`) üretmeniz gerekir. Ayrıntılar için [ABP belgelerine](https://abp.io/docs/latest/solution-templates/layered-web-application/deployment) bakın.

## Lisans

Henüz bir lisans eklenmemiştir.
