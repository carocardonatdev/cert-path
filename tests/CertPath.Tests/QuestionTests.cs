using CertPath.Core;

namespace CertPath.Tests;

public sealed class QuestionTests
{
    private static readonly Cert Cert = new("gh-300", "GH-300", "GitHub Copilot", "", 1, 700, 50, 100, "", "", "", "");

    [Fact]
    public void Reads_single_and_multiple_answer_questions()
    {
        var errors = new List<string>();
        var questions = QuestionParser.Parse("""
            ## 1
            domain: ai
            Which option?
            ```
            code
            ```

            - A. First
            - B. Second
              continues here

            answer: B
            es: Corta.
            en: Long
            explanation.

            ## 2
            Pick two.

            - A. One
            - B. Two
            - C. Three

            answer: A, C
            en: Because.
            """, Cert, new HashSet<string> { "ai" }, "q.md", errors);

        Assert.Empty(errors);
        Assert.Equal(2, questions.Count);
        Assert.Equal("Second continues here", questions[0].Options[1]);
        Assert.Equal([1], questions[0].Answers);
        Assert.Equal("ai", questions[0].DomainSlug);
        Assert.Contains("```", questions[0].Text);
        Assert.Equal("Long\nexplanation.", questions[0].English);
        Assert.True(questions[1].IsMultiple);
        Assert.Equal("", questions[1].DomainSlug);
    }

    [Fact]
    public void Reports_bad_questions()
    {
        var errors = new List<string>();
        QuestionParser.Parse("""
            ## 1
            domain: unknown
            Question?

            - A. Only one option

            answer: D
            """, Cert, new HashSet<string> { "ai" }, "q.md", errors);

        Assert.Equal(4, errors.Count);
    }
}
