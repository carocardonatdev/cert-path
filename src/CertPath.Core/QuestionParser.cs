using System.Text.RegularExpressions;

namespace CertPath.Core;

/// <summary>
/// Reads a <c>questions.md</c> file. Each question starts with a <c>## id</c> heading:
/// <code>
/// ## 12
/// domain: responsible-ai
/// Which statement is true?
///
/// - A. First option
/// - B. Second option
///
/// answer: B
/// es: Explicación corta.
/// en: Longer explanation.
/// note: Optional comment, for example if the answer may be outdated.
/// </code>
/// Several right answers are written as <c>answer: A, C</c>.
/// </summary>
public static partial class QuestionParser
{
    private static readonly string[] Keys = ["answer", "es", "en", "note", "source"];

    public static IReadOnlyList<Question> Parse(string markdown, Cert cert, ISet<string> domains, string name, List<string> errors, string set = "")
    {
        var questions = new List<Question>();
        // HTML comments hold notes for whoever edits the file, such as the format reminder at the top.
        markdown = Comment().Replace(markdown.ReplaceLineEndings("\n"), "");
        var headings = Heading().Matches(markdown);
        var ids = headings.Select(m => m.Groups[1].Value.Trim()).ToArray();

        for (var i = 0; i < headings.Count; i++)
        {
            var id = ids[i];
            var where = $"{name} question {id}";
            var start = headings[i].Index + headings[i].Length;
            var end = i + 1 < headings.Count ? headings[i + 1].Index : markdown.Length;
            var lines = markdown[start..end].Split('\n').ToList();
            var domain = "";
            var text = new List<string>();
            var options = new List<string>();
            var values = Keys.ToDictionary(k => k, _ => "");
            string? current = null;

            foreach (var raw in lines)
            {
                var line = raw.TrimEnd();
                if (options.Count == 0 && text.All(string.IsNullOrWhiteSpace) && line.StartsWith("domain:", StringComparison.Ordinal))
                {
                    domain = line["domain:".Length..].Trim();
                    continue;
                }

                if (Option().Match(line) is { Success: true } option && values["answer"].Length == 0)
                {
                    if (option.Groups[1].Value[0] - 'A' != options.Count)
                    {
                        errors.Add($"{where}: options must be in order A, B, C...");
                    }

                    options.Add(option.Groups[2].Value.Trim());
                    current = "option";
                    continue;
                }

                if (Key().Match(line) is { Success: true } key)
                {
                    current = key.Groups[1].Value;
                    values[current] = key.Groups[2].Value.Trim();
                    continue;
                }

                if (current is null)
                {
                    text.Add(line);
                }
                else if (current == "option" && line.Length > 0)
                {
                    options[^1] += " " + line.Trim();
                }
                else if (current is not "option" and not "answer" && line.Length > 0)
                {
                    values[current] += "\n" + line;
                }
            }

            var questionText = string.Join('\n', text).Trim();
            var answers = values["answer"].Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries)
                .Select(a => a.Length == 1 ? a[0] - 'A' : -1).ToArray();

            var before = errors.Count;
            if (questionText.Length == 0)
            {
                errors.Add($"{where}: the question text is empty");
            }

            if (options.Count < 2)
            {
                errors.Add($"{where}: needs at least two options written as '- A. ...'");
            }

            if (answers.Length == 0 || answers.Any(a => a < 0 || a >= options.Count))
            {
                errors.Add($"{where}: 'answer:' must name existing options, like 'answer: B' or 'answer: A, C'");
            }

            if (domain.Length > 0 && !domains.Contains(domain))
            {
                errors.Add($"{where}: domain '{domain}' does not exist in this certification");
            }

            if (values["en"].Length == 0)
            {
                errors.Add($"{where}: 'en:' explanation is required");
            }

            if (errors.Count == before)
            {
                questions.Add(new Question($"{cert.Slug}-{id}", cert, domain, questionText, options, answers.Order().ToArray(),
                    values["es"].Trim(), values["en"].Trim(), values["note"].Trim(), values["source"].Trim(), set));
            }
        }

        errors.AddRange(ids.GroupBy(id => id).Where(g => g.Count() > 1).Select(g => $"{name}: question id {g.Key} is used more than once"));
        return questions;
    }

    [GeneratedRegex(@"<!--.*?-->", RegexOptions.Singleline)]
    private static partial Regex Comment();

    [GeneratedRegex(@"^## +(.+)$", RegexOptions.Multiline)]
    private static partial Regex Heading();

    [GeneratedRegex(@"^- ([A-H])\. +(.*)$")]
    private static partial Regex Option();

    [GeneratedRegex(@"^(answer|es|en|note|source): *(.*)$")]
    private static partial Regex Key();
}
