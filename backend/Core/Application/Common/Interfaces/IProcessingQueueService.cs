using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Common.Interfaces
{
    public interface IProcessingQueueService
    {
        ValueTask EnqueueAsync(string path);
        IAsyncEnumerable<string> DequeueAsync(CancellationToken cancelationToken);
    }
}
