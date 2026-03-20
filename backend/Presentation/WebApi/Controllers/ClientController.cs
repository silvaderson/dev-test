using Application.Client.Commands.AlterClient;
using Application.Client.Commands.CreateClient;
using Application.Client.Commands.ImportCsv;
using Application.Client.Queries.AllClientsQuery;
using Application.Client.Queries.ClientByDocumentNumberQuery;
using Application.Client.Queries.ClientByIdQuery;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Reflection.Metadata;
using System.Threading.Tasks;

namespace WebApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ClientController : ControllerBase
    {
        private readonly IMediator _mediator;

        public ClientController(IMediator mediator)
        {
            _mediator = mediator;
        }

        [HttpPost]
        [ProducesResponseType(typeof(Guid), StatusCodes.Status200OK)]
        public async Task<IActionResult> Create([FromBody] CreateClientCommandRequest request)
        {
            var response = await _mediator.Send(request);
            return Ok(response);
        }

        [HttpGet]
        [ProducesResponseType(typeof(IEnumerable<AllClientsQueryResponse>), StatusCodes.Status200OK)]
        public async Task<IActionResult> ListAll([FromQuery] string? document)
        {
            if (!string.IsNullOrWhiteSpace(document))
            {
                return Ok(await _mediator.Send(new ClientByDocumentNumberQueryRequest { DocumentNumber = document }));
            }

            return Ok(await _mediator.Send(new AllClientsQueryRequest()));
        }

        [HttpGet("{id}")]
        [ProducesResponseType(typeof(ClientByIdQueryResponse), StatusCodes.Status200OK)]
        public async Task<IActionResult> GetById([FromRoute] Guid id)
        {
            var response = await _mediator.Send(new ClientByIdQueryRequest { Id = id });

            return Ok(response);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(Guid id, [FromBody] AlterClientCommandRequest request)
        {
            if (id != request.Id)
            {
                return BadRequest();
            }

            await _mediator.Send(request);
            return NoContent();
        }

        [HttpPost("import")]
        [ProducesResponseType(typeof(Guid), StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> CreateFromCsv([FromForm] IFormFile file)
        {
            var response = await _mediator.Send(new ImportCsvCommandRequest { File = file });

            return Ok(response);
        }
    }
}
