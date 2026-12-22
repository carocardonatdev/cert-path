using CertPath.Core;

namespace CertPath.Tests;

public sealed class ContentTests
{
    [Fact]
    public void Repository_content_is_valid()
    {
        var root = FindRoot(AppContext.BaseDirectory) ?? FindRoot(Directory.GetCurrentDirectory())
            ?? throw new DirectoryNotFoundException("content/certs");

        var catalog = ContentLoader.Load(Path.Combine(root, "content"));

        Assert.NotEmpty(catalog.Certs);
        Assert.All(catalog.Questions, q => Assert.NotEmpty(q.Answers));
    }

    private static string? FindRoot(string? dir)
    {
        while (dir is not null && !Directory.Exists(Path.Combine(dir, "content", "certs")))
        {
            dir = Path.GetDirectoryName(dir);
        }

        return dir;
    }
}
