using System.Text.RegularExpressions;

namespace CertPath.Core;

/// <summary>
/// Knowledge checks are written as <c>```quiz</c> blocks: Markdown renders them as code and site.js turns
/// them into questions. This class checks their format at build time.
/// </summary>
public static partial class Widgets
{
    public static IEnumerable<string> ValidateQuizzes(string markdown)
    {
        foreach (Match block in Fence().Matches(markdown.ReplaceLineEndings("\n")))
        {
            var lines = block.Groups[1].Value.Split('\n').Select(l => l.Trim()).ToList();
            var question = new List<string>();
            foreach (var line in lines.Append(""))
            {
                if (line.Length > 0)
                {
                    question.Add(line);
                    continue;
                }

                if (question.Count == 0)
                {
                    continue;
                }

                if (!question[0].StartsWith("? ", StringComparison.Ordinal))
                {
                    yield return $"quiz question must start with '? ': '{question[0]}'";
                }
                else if (question.Count(l => l.StartsWith("- ", StringComparison.Ordinal) || l.StartsWith("+ ", StringComparison.Ordinal)) < 2 ||
                         !question.Any(l => l.StartsWith("+ ", StringComparison.Ordinal)))
                {
                    yield return $"'{question[0]}' needs two or more options and at least one marked with '+'";
                }

                question.Clear();
            }
        }
    }

    [GeneratedRegex(@"^```quiz[ \t]*\n(.*?)\n```", RegexOptions.Singleline | RegexOptions.Multiline)]
    private static partial Regex Fence();
}
