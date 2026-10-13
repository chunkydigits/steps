namespace Godu.Model.Responses;

public sealed class SampleLinkResponse
{
    public required string Url { get; init; }
    public required DateTime ExpiresUtc { get; init; }
}
