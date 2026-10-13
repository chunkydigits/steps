using Godu.Model.Requests;
using Godu.Service.StepsItems;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Godu.Api.Controllers;

[ApiController]
[Route("api/samples/{token}")]
public sealed class SampleStepsController : ControllerBase
{
    private readonly IStepsItemService _steps;

    public SampleStepsController(IStepsItemService steps) => _steps = steps;

    [AllowAnonymous]
    [HttpGet]
    public async Task<IActionResult> GetAsync(string token, CancellationToken cancellationToken = default)
    {
         var item = await _steps.GetSampleAsync(token, cancellationToken);
        return item is null ? NotFound() : Ok(item);
    }

    [Authorize]
    [HttpPost("claim")]
    public async Task<IActionResult> ClaimAsync(
        string token,
        [FromBody] ClaimSampleRequest request,
        CancellationToken cancellationToken = default)
    {
        try { return Ok(await _steps.ClaimSampleAsync(token, request, cancellationToken)); }
        catch (KeyNotFoundException ex) { return Problem(detail: ex.Message, statusCode: 404); }
        catch (InvalidOperationException ex) { return Problem(detail: ex.Message, statusCode: 400); }
    }
}
