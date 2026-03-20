using Application.Common.Interfaces;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Channels;
using System.Threading.Tasks;

namespace Application.Client.Commands.ImportCsv.Services
{
    public class ProcessingQueueService : IProcessingQueueService
    {
        private readonly Channel<string> _queue = Channel.CreateUnbounded<string>();
        public async ValueTask EnqueueAsync(string filePath) => await _queue.Writer.WriteAsync(filePath);
        public IAsyncEnumerable<string> DequeueAsync(CancellationToken ct) => _queue.Reader.ReadAllAsync(ct);
    }
}
