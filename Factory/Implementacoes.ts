
export interface DocumentoFinanceiro {
  emitir(): string;
}


export class Boleto implements DocumentoFinanceiro {
  emitir(): string {
    return 'Boleto bancário emitido com vencimento para 10 dias.';
  }
}

export class NotaFiscal implements DocumentoFinanceiro {
  emitir(): string {
    return 'Nota Fiscal emitida com valor de impostos calculados.';
  }
}

export class Recibo implements DocumentoFinanceiro {
  emitir(): string {
    return 'Recibo emitido confirmando o pagamento.';
  }
}

export type TipoDocumento = 'boleto' | 'nota' | 'recibo';

export class DocumentoFactory {
  static criarDocumento(tipo: TipoDocumento): DocumentoFinanceiro {
    switch (tipo) {
      case 'boleto':
        return new Boleto();
      case 'nota':
        return new NotaFiscal();
      case 'recibo':
        return new Recibo();
      default:
        throw new Error(`Tipo de documento "${tipo}" não é suportado.`);
    }
  }
}