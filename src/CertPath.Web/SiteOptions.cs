namespace CertPath.Web;

/// <summary>Bound from the <c>Site</c> section of appsettings.json.</summary>
public sealed class SiteOptions
{
    public string Name { get; set; } = "Cert Path";

    public string Description { get; set; } = "";

    /// <summary>Path the site is served under. Always <c>/</c> on Cloudflare.</summary>
    public string BasePath { get; set; } = "/";
}
