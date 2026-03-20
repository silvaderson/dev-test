using Application.Client.Commands.AlterClient;
using FluentValidation;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Application.Client.Commands.ImportCsv
{
    public class ImportCsvCommandValidator : AbstractValidator<ImportCsvCommandRequest>
    {
        public ImportCsvCommandValidator()
        {
            RuleFor(x => x.File)
                .NotNull().WithMessage("O arquivo é obrigatório.")
                .Must(file => file.Length > 0).WithMessage("O arquivo não pode estar vazio.")
                .Must(file => file.FileName.EndsWith(".csv", StringComparison.OrdinalIgnoreCase))
                .WithMessage("Apenas arquivos .csv são permitidos.")
                .Must(file => file.Length <= 5 * 1024 * 1024)
                .WithMessage("O arquivo deve ter no máximo 5MB.");
        }
    }
}
