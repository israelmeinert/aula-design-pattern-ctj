// app.ts
import { DocumentoFactory } from './Implementacoes.ts';

const tipoDocumento = 'nota'; // pode vir de um formulário, API, etc.
const documento = DocumentoFactory.criarDocumento(tipoDocumento);

console.log(documento.emitir());