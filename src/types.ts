export type Page = 'home' | 'login' | 'painel' | 'servicos' | 'contato';

export interface LegalProcess {
  id: string;
  numero: string;
  titulo: string;
  cliente: string;
  tribunal: string;
  classe: string;
  situacao: 'Ativo' | 'Em Julgamento' | 'Concluído' | 'Suspenso';
  ultimaMovimentacao: string;
  dataAtualizacao: string;
  advogadoResponsavel: string;
}

export interface PracticeArea {
  id: string;
  titulo: string;
  icon: string; // Bootstrap icon class
  resumo: string;
  descricaoCompleta: string;
  topicos: string[];
}

export interface FAQItem {
  pergunta: string;
  resposta: string;
  categoria: string;
}

export interface ContactMessage {
  nome: string;
  email: string;
  telefone: string;
  assunto: string;
  mensagem: string;
  urgencia: 'Baixa' | 'Média' | 'Alta';
}
