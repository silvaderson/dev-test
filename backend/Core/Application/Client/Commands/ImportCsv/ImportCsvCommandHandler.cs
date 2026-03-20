
using Application.Client.Commands.ImportCsv;
using Application.Common.Interfaces;
using MediatR;
using System;
using System.IO;
using System.Threading;
using System.Threading.Tasks;

namespace Application.User.Commands.ImportCsv
{
    public class ImportCsvCommandHandler : IRequestHandler<ImportCsvCommandRequest>
    {
        private readonly IProcessingQueueService _queueService;
        public ImportCsvCommandHandler(IProcessingQueueService queue)
        {
            _queueService = queue;
        }

        public async Task<Unit> Handle(ImportCsvCommandRequest request, CancellationToken cancellationToken)
        {
            var _storagePath = Path.Combine(Directory.GetCurrentDirectory(), "Uploads", "CSV");

            if (!Directory.Exists(_storagePath))
            {
                Directory.CreateDirectory(_storagePath);
            }

            var fileName = $"{DateTime.Now:yyyyMMdd_HHmm}_{request.File.FileName}";
            var filePath = Path.Combine(_storagePath, fileName);

            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await request.File.CopyToAsync(stream, cancellationToken);
            }

            await _queueService.EnqueueAsync(filePath);

            return Unit.Value;
        }
    }
}
