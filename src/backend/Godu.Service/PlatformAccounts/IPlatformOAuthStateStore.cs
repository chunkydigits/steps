namespace Godu.Service.PlatformAccounts;

public interface IPlatformOAuthStateStore
{
    string Create(string userId);

    string Create(string userId, string? returnPath);

    bool TryConsume(string state, out string userId);

    bool TryConsume(string state, out string userId, out string? returnPath);
}
