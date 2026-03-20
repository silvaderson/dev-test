
using Application.Client.Commands.AlterClient;
using Application.Common.Exceptions;
using Application.Common.Interfaces;
using Domain;
using MediatR;
using Microsoft.EntityFrameworkCore;
using System.Threading;
using System.Threading.Tasks;

namespace Application.User.Commands.UpdateUser
{
    public class AlterClientCommandHandler : IRequestHandler<AlterClientCommandRequest>
    {
        private readonly IClientControlContext _context;

        public AlterClientCommandHandler(IClientControlContext context)
        {
            _context = context;
        }

        public async Task<Unit> Handle(AlterClientCommandRequest request, CancellationToken cancellationToken)
        {
            var client = await _context.Clients.FirstOrDefaultAsync(u => u.Id == request.Id, cancellationToken);

            if (client == null)
            {
                throw new NotFoundException(nameof(Client), request.Id);
            }

            client.UpdateClient(
                 request.FirstName,
                 request.LastName,
                 request.PhoneNumber,
                 request.Email,
                 request.DocumentNumber,
                 request.BirthDate,
                 new Address(
                     request.Address.PostalCode,
                     request.Address.AddressLine,
                     request.Address.Number,
                     request.Address.Complement,
                     request.Address.Neighborhood,
                     request.Address.City,
                     request.Address.State
                 ));

            if (await _context.Clients.AnyAsync(x => x.DocumentNumber == request.DocumentNumber && x.Id != client.Id, cancellationToken))
                throw new BadRequestException("Document already exists");

            await _context.SaveChangesAsync(cancellationToken);

            return Unit.Value;
        }
    }
}
