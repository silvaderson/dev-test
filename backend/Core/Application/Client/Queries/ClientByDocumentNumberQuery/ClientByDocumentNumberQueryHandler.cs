using Application.Common.Interfaces;
using MediatR;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Client.Queries.ClientByDocumentNumberQuery
{
    public class ClientByDocumentNumberQuery : IRequestHandler<ClientByDocumentNumberQueryRequest, List<ClientByDocumentNumberQueryResponse>>
    {
        private readonly IClientControlContext _context;

        public ClientByDocumentNumberQuery(IClientControlContext context)
        {
            _context = context;
        }

        public async Task<List<ClientByDocumentNumberQueryResponse>> Handle(ClientByDocumentNumberQueryRequest request, CancellationToken cancellationToken)
        {
            var client = await _context.Clients
                .Where(x=>x.DocumentNumber.Contains(request.DocumentNumber))
                .Select(x => new ClientByDocumentNumberQueryResponse
                {
                    Id = x.Id,
                    CreatedAt = x.CreatedAt,
                    FirstName = x.FirstName,
                    LastName = x.LastName,
                    Email = x.Email,
                    PhoneNumber = x.PhoneNumber,
                    DocumentNumber = x.DocumentNumber,
                    BirthDate = x.BirthDate,
                    Address = new Models.AddressModel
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
                .OrderBy(x => x.FirstName)
                .ThenBy(x => x.LastName)
                .ToListAsync();

            return client;
        }
    }
}
