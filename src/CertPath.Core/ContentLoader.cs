using System.Globalization;
using System.Text.RegularExpressions;

namespace CertPath.Core;

/// <summary>Thrown when content files are invalid. Lists every problem, not just the first one.</summary>
public sealed class ContentException(IReadOnlyList<string> errors)
    : Exception("Invalid content:" + Environment.NewLine + string.Join(Environment.NewLine, errors))
{
    public IReadOnlyList<string> Errors { get; } = errors;
}

/// <summary>
/// Builds a <see cref="CertCatalog"/> from <c>content/certs/</c>:
/// <c>&lt;cert&gt;/_cert.md</c>, <c>&lt;cert&gt;/&lt;domain&gt;/_domain.md</c>, topic files inside each domain,
/// and an optional <c>&lt;cert&gt;/questions.md</c>.
/// </summary>
public static partial class ContentLoader
{
    public static CertCatalog Load(string contentPath)
    {
        var errors = new List<string>();
        var certs = new List<Cert>();
        var domains = new List<Domain>();
        var topics = new List<Topic>();
        var questions = new List<Question>();
        var sets = new List<QuestionSet>();

        foreach (var certFolder in Folders(Path.Combine(contentPath, "certs")))
        {
            var certSlug = Path.GetFileName(certFolder);
            var certName = $"certs/{certSlug}/_cert.md";
            if (Read(Path.Combine(certFolder, "_cert.md"), certName, errors) is not { } c)
            {
                continue;
            }

            Require(c, ["code", "title", "summary"], certName, errors);
            CheckSlug(certSlug, certName, errors);
            var cert = new Cert(certSlug, c.Get("code"), c.Get("title"), c.Get("summary"), Number(c, "order", certName, errors, 1),
                Number(c, "passing-score", certName, errors, 700), Number(c, "exam-questions", certName, errors, 50),
                Number(c, "exam-minutes", certName, errors, 100), c.Get("study-guide"), c.Get("skills-date"), c.Get("icon"), c.Body);
            certs.Add(cert);

            var certDomains = new List<Domain>();
            foreach (var domainFolder in Folders(certFolder).Where(f => Path.GetFileName(f) != "questions"))
            {
                var domainSlug = Path.GetFileName(domainFolder);
                var domainName = $"certs/{certSlug}/{domainSlug}/_domain.md";
                if (Read(Path.Combine(domainFolder, "_domain.md"), domainName, errors) is not { } d)
                {
                    continue;
                }

                Require(d, ["title", "weight"], domainName, errors);
                CheckSlug(domainSlug, domainName, errors);
                var domain = new Domain(domainSlug, cert, Number(d, "order", domainName, errors), d.Get("title"), d.Get("weight"), d.Body);
                certDomains.Add(domain);
                CheckQuizzes(d.Body, domainName, errors);

                foreach (var file in Directory.EnumerateFiles(domainFolder, "*.md").Where(f => Path.GetFileName(f) != "_domain.md").Order(StringComparer.Ordinal))
                {
                    var slug = Path.GetFileNameWithoutExtension(file);
                    var name = $"certs/{certSlug}/{domainSlug}/{slug}.md";
                    if (Read(file, name, errors) is not { } t)
                    {
                        continue;
                    }

                    Require(t, ["title", "summary"], name, errors);
                    CheckSlug(slug, name, errors);
                    CheckQuizzes(t.Body, name, errors);
                    topics.Add(new Topic(slug, domain, Number(t, "order", name, errors), t.Get("title"), t.Get("summary"), t.Body,
                        t.Get("module"), t.Get("module-url")));
                    if (t.Get("module-url") is { Length: > 0 } url && !url.StartsWith("https://", StringComparison.Ordinal))
                    {
                        errors.Add($"{name}: 'module-url' must start with https://");
                    }
                }
            }

            domains.AddRange(certDomains);
            LoadQuestions(certFolder, certSlug, cert, certDomains.Select(d => d.Slug).ToHashSet(), questions, sets, errors);
        }

        return errors.Count == 0 ? new CertCatalog(certs, domains, topics, questions, sets) : throw new ContentException(errors);
    }

    /// <summary>
    /// Reads <c>questions.md</c> and every file in <c>questions/</c>. Each file is a set (a source of
    /// questions). A file may start with front matter: <c>title</c>, <c>description</c> and <c>order</c>.
    /// </summary>
    private static void LoadQuestions(string certFolder, string certSlug, Cert cert, ISet<string> domains,
        List<Question> questions, List<QuestionSet> sets, List<string> errors)
    {
        var files = new List<string>();
        var single = Path.Combine(certFolder, "questions.md");
        if (File.Exists(single))
        {
            files.Add(single);
        }

        var folder = Path.Combine(certFolder, "questions");
        if (Directory.Exists(folder))
        {
            files.AddRange(Directory.EnumerateFiles(folder, "*.md").Where(f => !Path.GetFileName(f).StartsWith('_')).Order(StringComparer.Ordinal));
        }

        var seen = new Dictionary<string, string>();
        foreach (var file in files)
        {
            var name = Path.GetRelativePath(Path.GetDirectoryName(certFolder)!, file).Replace('\\', '/');
            name = $"certs/{name}";
            var slug = Path.GetFileNameWithoutExtension(file);
            var text = File.ReadAllText(file);
            string title = slug, description = "";
            var order = sets.Count + 1;
            if (text.TrimStart('\uFEFF').StartsWith("---", StringComparison.Ordinal))
            {
                try
                {
                    var front = FrontMatter.Parse(text);
                    title = front.Get("title") is { Length: > 0 } t ? t : slug;
                    description = front.Get("description");
                    order = Number(front, "order", name, errors, order);
                    text = front.Body;
                }
                catch (FormatException ex)
                {
                    errors.Add($"{name}: {ex.Message}");
                    continue;
                }
            }

            var parsed = QuestionParser.Parse(text, cert, domains, name, errors, slug);
            foreach (var q in parsed)
            {
                if (seen.TryGetValue(q.Id, out var other))
                {
                    errors.Add($"{name}: question id {q.Id[(certSlug.Length + 1)..]} is also used in {other}");
                }
                else
                {
                    seen[q.Id] = name;
                }
            }

            questions.AddRange(parsed);
            if (parsed.Count > 0)
            {
                sets.Add(new QuestionSet(slug, cert, title, description, order));
            }
        }
    }

    private static IEnumerable<string> Folders(string path) =>
        Directory.Exists(path) ? Directory.EnumerateDirectories(path).Order(StringComparer.Ordinal) : [];

    private static FrontMatter? Read(string file, string name, List<string> errors)
    {
        if (!File.Exists(file))
        {
            errors.Add($"{name}: missing");
            return null;
        }

        try
        {
            return FrontMatter.Parse(File.ReadAllText(file));
        }
        catch (FormatException exception)
        {
            errors.Add($"{name}: {exception.Message}");
            return null;
        }
    }

    private static void CheckQuizzes(string body, string name, List<string> errors) =>
        errors.AddRange(Widgets.ValidateQuizzes(body).Select(problem => $"{name}: {problem}"));

    private static int Number(FrontMatter matter, string key, string name, List<string> errors, int fallback = 0)
    {
        var text = matter.Get(key);
        if (text.Length == 0)
        {
            return fallback;
        }

        if (int.TryParse(text, CultureInfo.InvariantCulture, out var value) && value >= 0)
        {
            return value;
        }

        errors.Add($"{name}: '{key}' must be a whole number");
        return fallback;
    }

    private static void Require(FrontMatter matter, string[] keys, string name, List<string> errors) =>
        errors.AddRange(keys.Where(k => string.IsNullOrWhiteSpace(matter.Get(k))).Select(k => $"{name}: '{k}' is required"));

    private static void CheckSlug(string slug, string name, List<string> errors)
    {
        if (!SlugPattern().IsMatch(slug))
        {
            errors.Add($"{name}: names may only use lowercase letters, digits and hyphens");
        }
    }

    [GeneratedRegex(@"\A[a-z0-9]+(-[a-z0-9]+)*\z")]
    private static partial Regex SlugPattern();
}
