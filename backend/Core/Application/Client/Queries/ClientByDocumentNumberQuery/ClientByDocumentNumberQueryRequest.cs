using Application.Client.Queries.ClientByIdQuery;
using MediatR;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.Client.Queries.ClientByDocumentNumberQuery
{
    public class ClientByDocumentNumberQueryRequest : IRequest<List<ClientByDocumentNumberQueryResponse>>
    {
        public string DocumentNumber { get; set; }
    }
}
