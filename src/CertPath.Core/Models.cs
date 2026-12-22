namespace CertPath.Core;

/// <summary>A certification, described by <c>content/certs/&lt;slug&gt;/_cert.md</c>.</summary>
public sealed record Cert(
    string Slug,
    string Code,
    string Title,
    string Summary,
    int Order,
    int PassingScore,
    int ExamQuestions,
    int ExamMinutes,
    string StudyGuideUrl,
    string SkillsDate,
    string Icon,
    string Body);

/// <summary>A skill area of the exam, such as "Use GitHub Copilot responsibly (15–20%)".</summary>
public sealed record Domain(string Slug, Cert Cert, int Order, string Title, string Weight, string Body)
{
    public string Id => $"{Cert.Slug}/{Slug}";
}

/// <summary>A study page inside a domain, with notes and a knowledge check.</summary>
/// <summary>A study topic. <paramref name="Module"/> and <paramref name="ModuleUrl"/> name the Microsoft Learn module it covers, if any.</summary>
public sealed record Topic(string Slug, Domain Domain, int Order, string Title, string Summary, string Body, string Module = "", string ModuleUrl = "")
{
    public string Id => $"{Domain.Id}/{Slug}";
}

/// <summary>One exam-style question from <c>questions.md</c>.</summary>
public sealed record Question(
    string Id,
    Cert Cert,
    string DomainSlug,
    string Text,
    IReadOnlyList<string> Options,
    IReadOnlyList<int> Answers,
    string Spanish,
    string English,
    string Note,
    string Source,
    string Set = "")
{
    public bool IsMultiple => Answers.Count > 1;

    /// <summary>
    /// A short fingerprint of the text, options and answers. Saved with every answer, so an old
    /// attempt can tell that the question was edited after it was answered.
    /// </summary>
    public string Version
    {
        get
        {
            var text = string.Join("\u001f", [Text, .. Options, string.Join(",", Answers)]);
            var hash = System.Security.Cryptography.SHA256.HashData(System.Text.Encoding.UTF8.GetBytes(text));
            return Convert.ToHexString(hash, 0, 6).ToLowerInvariant();
        }
    }
}

/// <summary>
/// A file of questions from one source, such as <c>questions/certyiq.md</c>. Ids must be unique
/// across all the sets of a certification, because progress is saved by id.
/// </summary>
public sealed record QuestionSet(string Slug, Cert Cert, string Title, string Description, int Order)
{
    public string Id => $"{Cert.Slug}/{Slug}";
}
