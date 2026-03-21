using Application.Client.Models;
using Application.Common.Interfaces;
using MediatR;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Client.Queries.ClientByDocumentQuery
{
    public class ClientByDocumentQueryHandler : IRequestHandler<ClientByDocumentQueryRequest, ClientByDocumentQueryResponse>
    {
        private readonly IClientControlContext _context;
        public ClientByDocumentQueryHandler(IClientControlContext context)
        {
            _context = context;
        }
        public async Task<ClientByDocumentQueryResponse> Handle(ClientByDocumentQueryRequest request, CancellationToken cancellationToken)
        {
            var client = await _context.Clients
                .Where(x => x.DocumentNumber == request.DocumentNumber)
                .Select(x => new ClientByDocumentQueryResponse
                {
                    Id = x.Id,
                    CreatedAt = x.CreatedAt,
                    FirstName = x.FirstName,
                    LastName = x.LastName,
                    PhoneNumber = x.PhoneNumber,
                    Email = x.Email,
                    DocumentNumber = x.DocumentNumber,
                    BirthDate = x.BirthDate,
                    Address = new AddressModel
                    {
                        PostalCode = x.Address.PostalCode,
                        AddressLine = x.Address.AddressLine,
                        Number = x.Address.Number,
                        Complement = x.Address.Complement,
                        Neighborhood = x.Address.Neighborhood,
                        City = x.Address.City,
                        State = x.Address.State
                    }
                })
                .FirstOrDefaultAsync();

            return client;
        }
    }
}
