using Application.Client.Commands.CreateClient;
using Application.Client.Models;
using Domain;
using MediatR;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Services
{
    public class ClientImportBackgroundService : BackgroundService
    {
        private readonly IServiceProvider _serviceProvider;

        private readonly string _uploadDirectory = Path.Combine(Directory.GetCurrentDirectory(), "Uploads", "Clients");

        public ClientImportBackgroundService(IServiceProvider serviceProvider)
        {
            _serviceProvider = serviceProvider;
        }
        protected override async Task ExecuteAsync(CancellationToken cancellationToken)
        {
            if (!Directory.Exists(_uploadDirectory))
            {
                Directory.CreateDirectory(_uploadDirectory);
            }

            while (!cancellationToken.IsCancellationRequested)
            {
                var files = Directory.GetFiles(_uploadDirectory, "*.csv");

                foreach (var file in files)
                {
                    await ProcessFileAsync(file, cancellationToken);

                    File.Delete(file);
                }

                await Task.Delay(TimeSpan.FromSeconds(10), cancellationToken);
            }
        }

        private async Task ProcessFileAsync(string filePath, CancellationToken cancellationToken)
        {
            using var scope = _serviceProvider.CreateScope();
            var mediator = scope.ServiceProvider.GetRequiredService<IMediator>();

            var lines = await File.ReadAllLinesAsync(filePath, cancellationToken);

            for (int i = 1; i < lines.Length; i++)
            {
                if (string.IsNullOrWhiteSpace(lines[i]))
                {
                    continue;
                }
                    

                var columns = lines[i].Split(',');

                var createdCommand = new CreateClientCommandRequest
                {
                    FirstName = columns[0],
                    LastName = columns[1],
                    PhoneNumber = columns[2],
                    Email = columns[3],
                    DocumentNumber = columns[4],
                    BirthDate = DateOnly.Parse(columns[5]),
                    Address = new AddressModel
                    {
                        PostalCode = columns[6],
                        AddressLine = columns[7],
                        Number = columns[8],
                        Complement = columns[9],
                        Neighborhood = columns[10],
                        City = columns[11],
                        State = columns[12]
                    }
                };

                await mediator.Send(createdCommand, cancellationToken);
            }
        }
    }
}
