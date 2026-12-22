using CertPath.Core;

namespace CertPath.Web;

public static class ContentLocator
{
    /// <summary>
    /// Finds the repository's <c>content/</c> folder by walking up from the project, so edits
    /// show up without rebuilding. A published app falls back to the copy next to the binaries.
    /// </summary>
    public static string Find(string startPath)
    {
        for (var folder = new DirectoryInfo(startPath); folder is not null; folder = folder.Parent)
        {
            var candidate = Path.Combine(folder.FullName, "content");
            if (Directory.Exists(candidate) && Directory
                .EnumerateDirectories(candidate)
                .Any(topic => Path.GetFileName(topic) == "certs"))
            {
                return candidate;
            }
        }

        return Path.Combine(AppContext.BaseDirectory, "content");
    }
}
