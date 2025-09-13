using Volo.Abp.Authorization.Permissions;
using Volo.Abp.Localization;
using Volo.Abp.MultiTenancy;

namespace Acme.BookStore.Permissions;

public class BookStorePermissionDefinitionProvider : PermissionDefinitionProvider
{
    public override void Define(IPermissionDefinitionContext context)
    {
        // bookStoreGroup ve izinlerin isimlerini LocalizableString olarak veriyoruz
        var bookStoreGroup = context.AddGroup(BookStorePermissions.GroupName, L("BookStore"));

        // Dashboard permissions
        bookStoreGroup.AddPermission(BookStorePermissions.Dashboard.Host, L("Dashboard (Host)"), MultiTenancySides.Host);
        bookStoreGroup.AddPermission(BookStorePermissions.Dashboard.Tenant, L("Dashboard (Tenant)"), MultiTenancySides.Tenant);

        // Books permissions
        var booksPermission = bookStoreGroup.AddPermission(BookStorePermissions.Books.Default, L("Books"));
        booksPermission.AddChild(BookStorePermissions.Books.Create, L("Create"));
        booksPermission.AddChild(BookStorePermissions.Books.Edit, L("Edit"));
        booksPermission.AddChild(BookStorePermissions.Books.Delete, L("Delete"));

        // Authors permissions
        var authorsPermission = bookStoreGroup.AddPermission(
        BookStorePermissions.Authors.Default, L("Permission:Authors"));
        authorsPermission.AddChild(
        BookStorePermissions.Authors.Create, L("Permission:Authors.Create"));
        authorsPermission.AddChild(
        BookStorePermissions.Authors.Edit, L("Permission:Authors.Edit"));
        authorsPermission.AddChild(
        BookStorePermissions.Authors.Delete, L("Permission:Authors.Delete"));


    }



    // Localization olmasa da L() ile ILocalizableString döndürüyoruz
    private static ILocalizableString L(string name)
    {
        return new LocalizableString(name, "BookStore"); // "BookStore" resource adı, gerçekte olmasa da çalışır
    }
}
