using Godu.Service.StepsItems;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Godu.Api.Controllers;

[ApiController]
[Authorize]
[Route("api/admin/steps")]
public sealed class AdminStepsController : ControllerBase
{
    private readonly IStepsItemService _steps;

    public AdminStepsController(IStepsItemService steps) => _steps = steps;

    [HttpGet]
    public async Task<IActionResult> ListAsync(CancellationToken cancellationToken = default)
    {
        try { return Ok(await _steps.ListAllForAdminAsync(cancellationToken)); }
        catch (UnauthorizedAccessException ex) { return Problem(detail: ex.Message, statusCode: 403); }
    }

    [HttpPost("{id}/sample-link")]
    public async Task<IActionResult> CreateSampleLinkAsync(string id, CancellationToken cancellationToken = default)
    {
        try { return Ok(await _steps.CreateSampleLinkAsync(id, cancellationToken)); }
        catch (UnauthorizedAccessException ex) { return Problem(detail: ex.Message, statusCode: 403); }
        catch (KeyNotFoundException ex) { return Problem(detail: ex.Message, statusCode: 404); }
    }
}
