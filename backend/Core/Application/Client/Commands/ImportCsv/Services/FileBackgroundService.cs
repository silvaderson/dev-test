using Application.Client.Commands.CreateClient;
using Application.Client.Models;
using Application.Common.Interfaces;
using CsvHelper;
using CsvHelper.Configuration;
using Domain;
using MediatR;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Formats.Asn1;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Client.Commands.ImportCsv.Services
{
    public class FileBackgroundService : BackgroundService
    {
        private readonly IProcessingQueueService _queue;
        private readonly IServiceProvider _serviceProvider;

        public FileBackgroundService(
        IProcessingQueueService queue,
        IServiceProvider serviceProvider)
        {
            _queue = queue;
            _serviceProvider = serviceProvider;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            await foreach (var filePath in _queue.DequeueAsync(stoppingToken))
            {
                try
                {
                    await ProcessCsvFile(filePath, stoppingToken);
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"Erro crítico ao processar arquivo {filePath}: {ex.Message}");
                }
                finally
                {
                    if (File.Exists(filePath)) File.Delete(filePath);
                }
            }
        }

        private async Task ProcessCsvFile(string filePath, CancellationToken stoppingToken)
        {
            var config = new CsvConfiguration(CultureInfo.InvariantCulture)
            {
                Delimiter = ";",
                HeaderValidated = null,
                MissingFieldFound = null,
                PrepareHeaderForMatch = args => args.Header.Trim()
            };

            using var scope = _serviceProvider.CreateScope();
            var mediator = scope.ServiceProvider.GetRequiredService<IMediator>();

            using var reader = new StreamReader(filePath);
            using var csv = new CsvReader(reader, config);

            await csv.ReadAsync();
            csv.ReadHeader();

            while (await csv.ReadAsync())
            {
                if (stoppingToken.IsCancellationRequested) break;

                try
                {
                    var command = MapLineToCommand(csv);
                    await mediator.Send(command, stoppingToken);
                }
                catch (Exception ex)
                {
                    Console.WriteLine($"Erro na linha {csv.Context.Parser.Row}: {ex.Message}");
                }
            }
        }

        private CreateClientCommandRequest MapLineToCommand(CsvReader csv)
        {
            return new CreateClientCommandRequest
            {
                FirstName = csv.GetField("FirstName"),
                LastName = csv.GetField("LastName"),
                PhoneNumber = csv.GetField("PhoneNumber"),
                Email = csv.GetField("Email"),
                DocumentNumber = csv.GetField("DocumentNumber"),
                BirthDate = DateTime.TryParse(csv.GetField("BirthDate"), out var date) ? date : DateTime.MinValue,
                Address = new AddressModel
                {
                    PostalCode = csv.GetField("Address_PostalCode"),
                    AddressLine = csv.GetField("Address_AddressLine"),
                    Number = csv.GetField("Address_Number"),
                    Complement = csv.GetField("Address_Complement"),
                    Neighborhood = csv.GetField("Address_Neighborhood"),
                    City = csv.GetField("Address_City"),
                    State = csv.GetField("Address_State")
                }
            };
        }
    }
}
