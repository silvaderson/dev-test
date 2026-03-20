using Application.Client.Models;
using MediatR;
using System;

namespace Application.Client.Commands.AlterClient
{
    public class AlterClientCommandRequest : ClientModel, IRequest
    {
        public Guid Id { get; set; }
    }
}
