namespace CertPath.Core;

/// <summary>Everything in <c>content/</c>, in order. Immutable once loaded.</summary>
public sealed class CertCatalog(IEnumerable<Cert> certs, IEnumerable<Domain> domains, IEnumerable<Topic> topics, IEnumerable<Question> questions, IEnumerable<QuestionSet>? sets = null)
{
    public IReadOnlyList<Cert> Certs { get; } = certs.OrderBy(c => c.Order).ToArray();

    public IReadOnlyList<Domain> Domains { get; } = domains.OrderBy(d => d.Cert.Order).ThenBy(d => d.Order).ToArray();

    public IReadOnlyList<Topic> Topics { get; } = topics.OrderBy(t => t.Domain.Cert.Order).ThenBy(t => t.Domain.Order).ThenBy(t => t.Order).ToArray();

    public IReadOnlyList<Question> Questions { get; } = questions.ToArray();

    public IReadOnlyList<QuestionSet> Sets { get; } = (sets ?? []).OrderBy(s => s.Order).ToArray();

    public IEnumerable<QuestionSet> SetsOf(Cert cert) => Sets.Where(s => s.Cert == cert);

    public Cert? FindCert(string slug) => Certs.FirstOrDefault(c => c.Slug == slug);

    public IEnumerable<Domain> DomainsOf(Cert cert) => Domains.Where(d => d.Cert == cert);

    public IEnumerable<Topic> TopicsOf(Domain domain) => Topics.Where(t => t.Domain == domain);

    public IEnumerable<Question> QuestionsOf(Cert cert) => Questions.Where(q => q.Cert == cert);

    public Topic? FindTopic(string cert, string domain, string slug) =>
        Topics.FirstOrDefault(t => t.Domain.Cert.Slug == cert && t.Domain.Slug == domain && t.Slug == slug);

    public (Topic? Previous, Topic? Next) Neighbours(Topic topic)
    {
        var list = Topics.Where(t => t.Domain.Cert == topic.Domain.Cert).ToList();
        var i = list.IndexOf(topic);
        return (i > 0 ? list[i - 1] : null, i + 1 < list.Count ? list[i + 1] : null);
    }
}
