using CertPath.Core;
using CertPath.Web.Components;

namespace CertPath.Web;

/// <summary>Builds the web app. Shared by the normal run and the static export.</summary>
public static class WebHost
{
    public static WebApplication Build(string[] args, Action<WebApplicationBuilder>? configure = null)
    {
        var builder = WebApplication.CreateBuilder(args);
        var contentPath = ContentLocator.Find(builder.Environment.ContentRootPath);

        builder.Services.AddRazorComponents();
        builder.Services.Configure<SiteOptions>(builder.Configuration.GetSection("Site"));

        if (builder.Environment.IsDevelopment())
        {
            // Re-read the files on every request: save a question, refresh, see it.
            builder.Services.AddScoped(_ => ContentLoader.Load(contentPath));
        }
        else
        {
            builder.Services.AddSingleton(ContentLoader.Load(contentPath));
        }

        configure?.Invoke(builder);

        var app = builder.Build();
        app.UseStatusCodePagesWithReExecute("/not-found", createScopeForStatusCodePages: true);
        app.UseStaticFiles();
        app.UseRouting();
        app.UseAntiforgery();

        // The practice and exam pages load the questions of one certification from here.
        app.MapGet("/certs/{cert}/questions.json", (string cert, CertCatalog catalog) =>
            catalog.FindCert(cert) is { } found
                ? Results.Ok(new
                {
                    found.Slug,
                    found.Code,
                    found.PassingScore,
                    found.ExamQuestions,
                    found.ExamMinutes,
                    Domains = catalog.DomainsOf(found).Select(d => new { d.Slug, d.Title, d.Weight }),
                    Sets = catalog.SetsOf(found).Select(s => new { s.Slug, s.Title, s.Description }),
                    Questions = catalog.QuestionsOf(found).Select(q => new
                    {
                        q.Id,
                        V = q.Version,
                        q.Set,
                        Domain = q.DomainSlug,
                        q.Text,
                        q.Options,
                        q.Answers,
                        Es = q.Spanish,
                        En = q.English,
                        q.Note
                    })
                })
                : Results.NotFound());
        app.MapRazorComponents<App>();

        return app;
    }
}
