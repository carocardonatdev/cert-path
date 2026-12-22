using CertPath.Core;
using CertPath.Web;
using CertPath.Web.Commands;

try
{
    switch (args.FirstOrDefault())
    {
        case "validate":
            var catalog = ContentLoader.Load(ContentLocator.Find(Directory.GetCurrentDirectory()));
            foreach (var cert in catalog.Certs)
            {
                Console.WriteLine($"{cert.Code}: {catalog.DomainsOf(cert).Count()} domains, " +
                    $"{catalog.Topics.Count(t => t.Domain.Cert == cert)} topics, {catalog.QuestionsOf(cert).Count()} questions.");
            }

            Console.WriteLine("Content is valid.");
            return 0;
        case "export":
            return await ExportCommand.RunAsync(args[1..]);
        default:
            await WebHost.Build(args).RunAsync();
            return 0;
    }
}
catch (ContentException exception)
{
    Console.Error.WriteLine($"Found {exception.Errors.Count} problem(s) in content/:");
    foreach (var error in exception.Errors)
    {
        Console.Error.WriteLine($"  {error}");
    }

    return 1;
}
