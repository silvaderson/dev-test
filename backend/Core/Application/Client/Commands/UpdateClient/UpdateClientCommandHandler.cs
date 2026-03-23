using Application.Client.Models;
using Application.Common.Exceptions;
using Application.Common.Interfaces;
using Domain;
using MediatR;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Client.Commands.UpdateClient
{
    public class UpdateClientCommandHandler : IRequestHandler<UpdateClientCommandRequest, Guid>
    {
        private readonly IClientControlContext _context;
        public UpdateClientCommandHandler(IClientControlContext context) 
        {
            _context = context;
        }
        public async Task<Guid> Handle(UpdateClientCommandRequest request, CancellationToken cancellationToken)
        {
            var clientEntity = await _context.Clients.FindAsync(request.Id, cancellationToken);

            if (clientEntity == null) 
            {
                throw new NotFoundException(nameof(Domain.Client), request.Id);
            }

            var updateAddress = new Address(request.Address.PostalCode, request.Address.AddressLine, request.Address.Number,
                                            request.Address.Complement, request.Address.Neighborhood, request.Address.City, request.Address.State);

            clientEntity.Update(request.FirstName, request.LastName, request.PhoneNumber, request.Email, request.DocumentNumber, request.BirthDate, updateAddress);

            _context.Clients.Update(clientEntity);
            await _context.SaveChangesAsync(cancellationToken);

            return clientEntity.Id;
        }
    }
}
