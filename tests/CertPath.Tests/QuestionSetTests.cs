using CertPath.Core;

namespace CertPath.Tests;

public sealed class QuestionSetTests
{
    [Fact]
    public void Reads_one_question_set_per_file()
    {
        using var content = new TempContent();
        content.Questions("cert-path.md", "title: Cert Path\norder: 1", Question("cp-1"));
        content.Questions("other-source.md", "title: Other source\norder: 2", Question("os-1") + Question("os-2"));
        content.Questions("_README.md", "", "Notes only, not loaded.");

        var catalog = ContentLoader.Load(content.Root);

        Assert.Equal(["cert-path", "other-source"], catalog.Sets.Select(s => s.Slug));
        Assert.Equal("Other source", catalog.Sets[1].Title);
        Assert.Equal(2, catalog.Questions.Count(q => q.Set == "other-source"));
    }

    [Fact]
    public void Rejects_the_same_question_id_in_two_files()
    {
        using var content = new TempContent();
        content.Questions("a.md", "title: A", Question("q-1"));
        content.Questions("b.md", "title: B", Question("q-1"));

        var error = Assert.ThrowsAny<Exception>(() => ContentLoader.Load(content.Root));

        Assert.Contains("q-1", error.Message);
        Assert.Contains("also used in", error.Message);
    }

    [Fact]
    public void Question_version_changes_when_the_question_changes()
    {
        using var first = new TempContent();
        first.Questions("a.md", "title: A", Question("q-1"));
        using var second = new TempContent();
        second.Questions("a.md", "title: A", Question("q-1").Replace("answer: B", "answer: C"));

        var v1 = ContentLoader.Load(first.Root).Questions.Single().Version;
        var v2 = ContentLoader.Load(second.Root).Questions.Single().Version;

        Assert.NotEqual(v1, v2);
        Assert.Equal(12, v1.Length);
    }

    private static string Question(string id) => $"""
        ## {id}
        domain: basics
        Which option is right?

        - A. One
        - B. Two
        - C. Three

        answer: B
        en: Two is right.

        """;

    private sealed class TempContent : IDisposable
    {
        public string Root { get; } = Path.Combine(Path.GetTempPath(), "cert-path-test-" + Guid.NewGuid().ToString("N"));

        private string Cert => Path.Combine(Root, "certs", "demo");

        public TempContent()
        {
            Directory.CreateDirectory(Path.Combine(Cert, "basics"));
            Directory.CreateDirectory(Path.Combine(Cert, "questions"));
            File.WriteAllText(Path.Combine(Cert, "_cert.md"), "---\ncode: DEMO-1\ntitle: Demo\nsummary: A test certification.\n---\n");
            File.WriteAllText(Path.Combine(Cert, "basics", "_domain.md"), "---\ntitle: Basics\nweight: 100%\n---\n");
        }

        public void Questions(string file, string frontMatter, string body) =>
            File.WriteAllText(Path.Combine(Cert, "questions", file), (frontMatter.Length > 0 ? $"---\n{frontMatter}\n---\n" : "") + body);

        public void Dispose() => Directory.Delete(Root, recursive: true);
    }
}
