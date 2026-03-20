using Application.Client.Models;
using MediatR;
using Microsoft.AspNetCore.Http;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.Client.Commands.ImportCsv
{
    public class ImportCsvCommandRequest : IRequest
    {
        public IFormFile File { get; set; }
    }
}
