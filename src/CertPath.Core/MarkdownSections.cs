using System.Text;
using System.Text.RegularExpressions;

namespace CertPath.Core;

/// <summary>A heading and the Markdown under it, up to the next heading of the same or a higher level.</summary>
public sealed record MarkdownSection(string Title, string Id, string Body);

/// <summary>Splits Markdown into sections at one heading level, so pages can show each section as a fold.</summary>
public static partial class MarkdownSections
{
    /// <summary>Returns the text before the first heading of <paramref name="level"/>, and one section per heading.</summary>
    public static (string Intro, IReadOnlyList<MarkdownSection> Sections) Split(string markdown, int level)
    {
        var marker = new string('#', level) + " ";
        var intro = new StringBuilder();
        var sections = new List<MarkdownSection>();
        string? title = null;
        var body = new StringBuilder();
        var inFence = false;

        foreach (var line in markdown.Replace("\r\n", "\n").Split('\n'))
        {
            if (line.TrimStart().StartsWith("```", StringComparison.Ordinal))
            {
                inFence = !inFence;
            }

            if (!inFence && line.StartsWith(marker, StringComparison.Ordinal))
            {
                Flush();
                title = line[marker.Length..].Trim();
                body.Clear();
                continue;
            }

            (title is null ? intro : body).Append(line).Append('\n');
        }

        Flush();
        return (intro.ToString().Trim(), sections);

        void Flush()
        {
            if (title is not null)
            {
                sections.Add(new MarkdownSection(title, Slug(title), body.ToString().Trim()));
            }
        }
    }

    /// <summary>A URL fragment for a heading, such as "exam-strategy".</summary>
    public static string Slug(string title) =>
        NonWord().Replace(InlineMarks().Replace(title.ToLowerInvariant(), ""), "-").Trim('-');

    [GeneratedRegex(@"[`*_\[\]]")]
    private static partial Regex InlineMarks();

    [GeneratedRegex(@"[^a-z0-9]+")]
    private static partial Regex NonWord();
}
