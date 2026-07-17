import React, { useState } from 'react';
import { Page, LegalProcess } from '../types';

interface PainelProps {
  setCurrentPage: (page: Page) => void;
  onLogout: () => void;
  processes: LegalProcess[];
  setProcesses: React.Dispatch<React.SetStateAction<LegalProcess[]>>;
}

export default function Painel({ setCurrentPage, onLogout, processes, setProcesses }: PainelProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Todos' | 'Ativos' | 'Julgamento' | 'Concluídos'>('Todos');
  const [selectedProcessId, setSelectedProcessId] = useState<string | null>(processes[0]?.id || null);
  const [privateNote, setPrivateNote] = useState('');
  const [activeTab, setActiveTab] = useState<'processos' | 'mensagens' | 'solicitacoes'>('processos');
  
  // Messaging simulator states
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Dr. Roberto Castelo Branco', date: '12/07/2026 15:42', text: 'Prezado, já anexamos a contestação ao processo nº 1024351-77. A audiência foi confirmada para o dia 28/08. Qualquer dúvida, estou à disposição.' },
    { id: 2, sender: 'Dr. Roberto Castelo Branco', date: '05/07/2026 10:15', text: 'Bom dia. A liminar do Mandado de Segurança contra o ICMS foi deferida pelo Juízo da 2ª Vara de Fazenda Pública! Excelente vitória preliminar.' }
  ]);
  const [newMessageText, setNewMessageText] = useState('');
  const [messageSuccess, setMessageSuccess] = useState(false);

  // Solicitacoes states
  const [solicitations, setSolicitations] = useState([
    { id: 101, tipo: 'Cópia de Documentos', status: 'Atendido', data: '10/07/2026', descricao: 'Solicitação de cópia integral digitalizada da petição inicial.' },
    { id: 102, tipo: 'Declaração de Isenção', status: 'Em Análise', data: '14/07/2026', descricao: 'Envio de declaração anual de faturamento para certidão fiscal.' }
  ]);
  const [solicitationType, setSolicitationType] = useState('Reunião Virtual');
  const [solicitationDesc, setSolicitationDesc] = useState('');
  const [solicitationSuccess, setSolicitationSuccess] = useState(false);

  // Private notes dictionary to simulate saving notes for each process
  const [processNotes, setProcessNotes] = useState<Record<string, string>>({
    '1': 'Ligar para o Dr. Roberto para alinhar testemunhas da audiência trabalhista.',
    '2': 'Separar guias de pagamento dos últimos 3 meses para comprovar recolhimento.'
  });

  // Handle Note Save
  const handleSaveNote = (processId: string) => {
    setProcessNotes({
      ...processNotes,
      [processId]: privateNote
    });
    alert('Anotação de controle pessoal salva com sucesso para este processo!');
  };

  // Filter Processes
  const filteredProcesses = processes.filter(p => {
    const matchesSearch = 
      p.numero.includes(searchTerm) || 
      p.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.tribunal.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.classe.toLowerCase().includes(searchTerm.toLowerCase());

    if (statusFilter === 'Todos') return matchesSearch;
    if (statusFilter === 'Ativos') return matchesSearch && p.situacao === 'Ativo';
    if (statusFilter === 'Julgamento') return matchesSearch && p.situacao === 'Em Julgamento';
    if (statusFilter === 'Concluídos') return matchesSearch && p.situacao === 'Concluído';
    return matchesSearch;
  });

  // Handle New Message
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessageText.trim()) return;

    const newMsg = {
      id: Date.now(),
      sender: 'Você (Cliente)',
      date: 'Hoje, agora há pouco',
      text: newMessageText
    };

    setMessages([newMsg, ...messages]);
    setNewMessageText('');
    setMessageSuccess(true);
    setTimeout(() => setMessageSuccess(false), 4000);
  };

  // Handle New Solicitation
  const handleSendSolicitation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!solicitationDesc.trim()) return;

    const newSol = {
      id: Date.now(),
      tipo: solicitationType,
      status: 'Em Análise',
      data: '15/07/2026',
      descricao: solicitationDesc
    };

    setSolicitations([newSol, ...solicitations]);
    setSolicitationDesc('');
    setSolicitationSuccess(true);
    setTimeout(() => setSolicitationSuccess(false), 4000);
  };

  const selectedProcess = processes.find(p => p.id === selectedProcessId);

  // Load note when process selection changes
  React.useEffect(() => {
    if (selectedProcessId) {
      setPrivateNote(processNotes[selectedProcessId] || '');
    }
  }, [selectedProcessId]);

  return (
    <div className="container-fluid py-0" id="dashboard-fluid-container">
      <div className="row">
        
        {/* Left Sidebar Section (Responsive) */}
        <div className="col-lg-3 col-xl-2 px-0 sidebar d-flex flex-column" id="dashboard-sidebar">
          {/* Sidebar Top Profile Card */}
          <div className="p-4 border-bottom border-secondary text-center text-lg-start" id="sidebar-profile-card">
            <div className="d-flex align-items-center gap-3">
              <div className="rounded-circle bg-gold-light text-gold d-flex align-items-center justify-content-center fw-bold fs-5" style={{ width: '45px', height: '45px' }}>
                CC
              </div>
              <div>
                <h6 className="m-0 text-white fw-bold">Carlos Castelo</h6>
                <small className="text-white-50">Cliente Associado</small>
              </div>
            </div>
          </div>

          {/* Sidebar Menu Links */}
          <ul className="nav flex-column flex-row flex-lg-column justify-content-center justify-content-lg-start overflow-auto w-100" id="sidebar-navigation-menu">
            <li className="nav-item">
              <button 
                onClick={() => setActiveTab('processos')}
                className={`nav-link text-start w-100 border-0 ${activeTab === 'processos' ? 'active' : ''}`}
                id="sidebar-processos-tab"
              >
                <i className="bi bi-folder-check me-2"></i> Processos Jurídicos
              </button>
            </li>
            <li className="nav-item">
              <button 
                onClick={() => setActiveTab('mensagens')}
                className={`nav-link text-start w-100 border-0 ${activeTab === 'mensagens' ? 'active' : ''}`}
                id="sidebar-mensagens-tab"
              >
                <i className="bi bi-chat-dots me-2"></i> Mensagens <span className="badge bg-danger ms-1">2</span>
              </button>
            </li>
            <li className="nav-item">
              <button 
                onClick={() => setActiveTab('solicitacoes')}
                className={`nav-link text-start w-100 border-0 ${activeTab === 'solicitacoes' ? 'active' : ''}`}
                id="sidebar-solicitacoes-tab"
              >
                <i className="bi bi-file-earmark-plus me-2"></i> Nova Solicitação
              </button>
            </li>
            <li className="nav-item d-lg-none">
              <button 
                onClick={onLogout}
                className="nav-link text-start w-100 border-0 text-danger"
                id="sidebar-logout-mobile-tab"
              >
                <i className="bi bi-box-arrow-right me-2"></i> Sair do Painel
              </button>
            </li>
          </ul>

          <div className="mt-auto p-4 border-top border-secondary d-none d-lg-block" id="sidebar-footer-box">
            <button 
              onClick={onLogout} 
              className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center gap-2 py-2"
              id="sidebar-logout-desktop-btn"
            >
              <i className="bi bi-box-arrow-right"></i> Sair da Área
            </button>
          </div>
        </div>

        {/* Right Main Dashboard Area */}
        <div className="col-lg-9 col-xl-10 p-4 p-md-5" id="dashboard-main-content">
          
          {/* Welcome Alert */}
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-4" id="dashboard-welcome-header">
            <div>
              <span className="text-gold text-uppercase tracking-widest small fw-semibold">Área do Cliente Autenticada</span>
              <h2 className="font-serif m-0 fs-2">Olá, Carlos Castelo</h2>
              <p className="text-muted small m-0">Acompanhe com transparência o status e a evolução de suas ações judiciais.</p>
            </div>
            <div className="bg-white px-3 py-2 rounded shadow-sm border border-light text-navy small" id="dashboard-date-indicator">
              <i className="bi bi-clock-history text-gold me-2"></i>
              Último acesso: <strong>Hoje, às {new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</strong>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="row g-4 mb-5" id="dashboard-metrics-grid">
            {/* Active Processes Card */}
            <div className="col-md-4">
              <div className="card border-0 shadow-sm rounded-3 p-4 bg-white border-start border-4 border-primary">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted small text-uppercase fw-semibold mb-1">Processos Ativos</h6>
                    <h3 className="h2 m-0 text-navy fw-bold">
                      {processes.filter(p => p.situacao === 'Ativo' || p.situacao === 'Em Julgamento').length}
                    </h3>
                  </div>
                  <div className="bg-primary bg-opacity-10 text-primary rounded-circle p-3 fs-3">
                    <i className="bi bi-briefcase"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Unread Messages Card */}
            <div className="col-md-4">
              <div className="card border-0 shadow-sm rounded-3 p-4 bg-white border-start border-4 border-gold">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted small text-uppercase fw-semibold mb-1">Mensagens Pendentes</h6>
                    <h3 className="h2 m-0 text-navy fw-bold">{messages.length}</h3>
                  </div>
                  <div className="bg-gold-light text-gold rounded-circle p-3 fs-3">
                    <i className="bi bi-chat-left-text"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Next Hearing Card */}
            <div className="col-md-4">
              <div className="card border-0 shadow-sm rounded-3 p-4 bg-white border-start border-4 border-success">
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="text-muted small text-uppercase fw-semibold mb-1">Próxima Audiência</h6>
                    <h3 className="h6 m-0 text-success fw-bold">28/08/2026 às 14h</h3>
                    <small className="text-muted">Ação Trabalhista (RT)</small>
                  </div>
                  <div className="bg-success bg-opacity-10 text-success rounded-circle p-3 fs-3">
                    <i className="bi bi-calendar-event"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Conditional View Rendering based on activeTab */}
          
          {/* TAB 1: PROCESS LIST & EXPANSIONS */}
          {activeTab === 'processos' && (
            <div className="row g-4" id="dashboard-tab-processos-content">
              {/* Processes List Table Column */}
              <div className="col-xl-8">
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                  <div className="bg-navy-dark text-white p-4 d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
                    <h4 className="h5 m-0 text-white font-serif"><i className="bi bi-search me-2 text-gold"></i>Meus Processos Ativos</h4>
                    {/* Search Field inside Panel */}
                    <div className="position-relative" style={{ minWidth: '220px' }}>
                      <input 
                        type="text" 
                        className="form-control form-control-sm ps-4 bg-white bg-opacity-10 border-secondary text-white placeholder-white-50"
                        placeholder="Pesquisar nº ou título..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        id="process-search-input"
                      />
                      <i className="bi bi-search text-white-50 position-absolute start-2 top-50 translate-middle-y small"></i>
                    </div>
                  </div>

                  {/* Filter tabs */}
                  <div className="bg-light p-3 border-bottom d-flex gap-2 flex-wrap" id="process-filter-tabs">
                    {(['Todos', 'Ativos', 'Julgamento', 'Concluídos'] as const).map((filter) => (
                      <button
                        key={filter}
                        onClick={() => setStatusFilter(filter)}
                        className={`btn btn-sm rounded-pill px-3 ${statusFilter === filter ? 'btn-gold' : 'btn-outline-secondary'}`}
                        id={`btn-filter-${filter}`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>

                  {/* Processes Table */}
                  <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0" id="processes-dashboard-table">
                      <thead className="table-light text-uppercase font-monospace small">
                        <tr>
                          <th>Identificação do Processo</th>
                          <th>Classe / Comarca</th>
                          <th className="text-center">Situação</th>
                          <th className="text-end">Ações</th>
                        </tr>
                      </thead>
                      <tbody className="small">
                        {filteredProcesses.length > 0 ? (
                          filteredProcesses.map((p) => (
                            <tr 
                              key={p.id} 
                              className={selectedProcessId === p.id ? 'table-warning table-opacity-10' : ''}
                              style={{ cursor: 'pointer' }}
                              onClick={() => setSelectedProcessId(p.id)}
                              id={`process-tr-${p.id}`}
                            >
                              <td>
                                <div className="fw-bold text-navy">{p.titulo}</div>
                                <div className="text-muted font-monospace">{p.numero}</div>
                              </td>
                              <td>
                                <div>{p.classe}</div>
                                <div className="text-muted small">{p.tribunal}</div>
                              </td>
                              <td className="text-center">
                                <span className={`badge px-2 py-1 ${
                                  p.situacao === 'Ativo' ? 'bg-success bg-opacity-10 text-success' :
                                  p.situacao === 'Em Julgamento' ? 'bg-warning bg-opacity-10 text-warning border border-warning' :
                                  p.situacao === 'Concluído' ? 'bg-secondary bg-opacity-10 text-secondary' :
                                  'bg-danger bg-opacity-10 text-danger'
                                }`}>
                                  {p.situacao}
                                </span>
                              </td>
                              <td className="text-end" onClick={(e) => e.stopPropagation()}>
                                <button 
                                  onClick={() => setSelectedProcessId(p.id)}
                                  className={`btn btn-sm ${selectedProcessId === p.id ? 'btn-gold' : 'btn-outline-gold'}`}
                                  id={`btn-inspect-${p.id}`}
                                >
                                  Inspecionar <i className="bi bi-eye ms-1"></i>
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={4} className="text-center py-5 text-muted">
                              <i className="bi bi-folder-x fs-1 text-gold-light d-block mb-3"></i>
                              Nenhum processo encontrado para os filtros selecionados.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Inspector Panel Column */}
              <div className="col-xl-4">
                {selectedProcess ? (
                  <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white" id="process-inspector-card">
                    <div className="bg-navy-dark text-white p-4">
                      <h5 className="h6 font-serif text-gold text-uppercase tracking-wider m-0">Movimentações Jurídicas</h5>
                      <h4 className="font-serif text-white h5 mt-2 m-0">{selectedProcess.titulo}</h4>
                      <p className="font-monospace small text-white-50 m-0 mt-1">{selectedProcess.numero}</p>
                    </div>

                    <div className="p-4 bg-white">
                      {/* Process Metadata */}
                      <div className="row g-3 mb-4 pb-3 border-bottom small" id="inspector-metadata">
                        <div className="col-6">
                          <span className="text-muted d-block small">Advogado Responsável:</span>
                          <strong className="text-navy">{selectedProcess.advogadoResponsavel}</strong>
                        </div>
                        <div className="col-6">
                          <span className="text-muted d-block small">Última Atualização:</span>
                          <strong className="text-navy">{selectedProcess.dataAtualizacao}</strong>
                        </div>
                      </div>

                      {/* Milestones / Timelines */}
                      <h6 className="fw-bold text-navy mb-3 small text-uppercase tracking-widest"><i className="bi bi-clock-history text-gold me-2"></i>Histórico do Processo</h6>
                      <div className="position-relative ps-3 border-start border-secondary border-opacity-20 ms-2 mb-4" id="inspector-timeline">
                        
                        {/* Timeline point 1 */}
                        <div className="position-relative mb-3">
                          <div className="position-absolute rounded-circle bg-gold-hover" style={{ width: '10px', height: '10px', left: '-21px', top: '5px' }}></div>
                          <span className="text-gold small fw-bold">{selectedProcess.dataAtualizacao}</span>
                          <p className="text-navy font-semibold m-0 small">{selectedProcess.ultimaMovimentacao}</p>
                          <p className="text-muted small m-0">Petição devidamente protocolizada no sistema do tribunal e aguardando juntada do magistrado.</p>
                        </div>

                        {/* Timeline point 2 */}
                        <div className="position-relative mb-3">
                          <div className="position-absolute rounded-circle bg-navy" style={{ width: '10px', height: '10px', left: '-21px', top: '5px' }}></div>
                          <span className="text-muted small">01/07/2026</span>
                          <p className="text-navy font-semibold m-0 small">Análise de Provas e Documentação</p>
                          <p className="text-muted small m-0">Fase de saneamento do processo. Documentos complementares revisados pela banca Castelo Branco.</p>
                        </div>

                        {/* Timeline point 3 */}
                        <div className="position-relative">
                          <div className="position-absolute rounded-circle bg-navy" style={{ width: '10px', height: '10px', left: '-21px', top: '5px' }}></div>
                          <span className="text-muted small">15/06/2026</span>
                          <p className="text-navy font-semibold m-0 small">Distribuição de Petição Inicial</p>
                          <p className="text-muted small m-0">Ação ajuizada e distribuída eletronicamente para a Vara competente.</p>
                        </div>
                      </div>

                      {/* Personal Notes Box */}
                      <div className="mt-4 pt-3 border-top" id="inspector-notes-box">
                        <label htmlFor="client-notes-textarea" className="form-label text-navy fw-semibold small text-uppercase tracking-wider">
                          <i className="bi bi-pencil-square text-gold me-1"></i> Minhas Anotações Privadas
                        </label>
                        <p className="text-muted small" style={{ fontSize: '0.75rem' }}>Use este espaço para salvar lembretes pessoais sobre este processo (apenas visível para você).</p>
                        <textarea 
                          id="client-notes-textarea"
                          className="form-control form-control-sm mb-2" 
                          rows={3}
                          placeholder="Digite aqui anotações importantes para você recordar..."
                          value={privateNote}
                          onChange={(e) => setPrivateNote(e.target.value)}
                        />
                        <button 
                          onClick={() => handleSaveNote(selectedProcess.id)}
                          className="btn btn-outline-gold btn-sm w-100 py-2 text-uppercase"
                          id="save-notes-btn"
                        >
                          Salvar Anotação
                        </button>
                      </div>

                    </div>
                  </div>
                ) : (
                  <div className="card p-4 text-center text-muted shadow-sm rounded-4" id="inspector-fallback-card">
                    Selecione um processo na tabela ao lado para ver detalhes e histórico de movimentações jurídicas.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: MESSAGES SYSTEM */}
          {activeTab === 'mensagens' && (
            <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white" id="dashboard-tab-mensagens-content">
              <div className="bg-navy-dark text-white p-4">
                <h4 className="h5 m-0 text-white font-serif"><i className="bi bi-chat-dots me-2 text-gold"></i>Canal de Mensagens</h4>
                <p className="text-white-50 small m-0">Fale diretamente com os advogados encarregados de sua pasta jurídica.</p>
              </div>
              <div className="p-4 bg-white">
                {messageSuccess && (
                  <div className="alert alert-success d-flex align-items-center gap-2 mb-4" role="alert" id="message-success-alert">
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Sua mensagem foi enviada com sucesso para Dr. Roberto Castelo Branco! Responderemos o mais breve possível.</span>
                  </div>
                )}

                {/* Send message form */}
                <form onSubmit={handleSendMessage} className="mb-5 bg-light p-4 rounded border" id="dashboard-message-form">
                  <h5 className="font-serif text-navy h6 mb-3 text-uppercase tracking-wider">Enviar Nova Mensagem</h5>
                  <div className="mb-3">
                    <label htmlFor="message-recipient-select" className="form-label small text-muted">Destinatário:</label>
                    <select className="form-select" id="message-recipient-select">
                      <option>Dr. Roberto Castelo Branco (Titular Principal)</option>
                      <option>Assessoria Jurídica de Suporte</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="message-text-area" className="form-label small text-muted">Sua Mensagem / Dúvida:</label>
                    <textarea 
                      className="form-control" 
                      id="message-text-area" 
                      rows={4} 
                      placeholder="Descreva aqui sua dúvida referente ao seu andamento processual..."
                      value={newMessageText}
                      onChange={(e) => setNewMessageText(e.target.value)}
                      required
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-gold px-4 py-2 text-uppercase" id="send-message-submit-btn">
                    Enviar Mensagem <i className="bi bi-send ms-2"></i>
                  </button>
                </form>

                {/* Historic of messages */}
                <h5 className="font-serif text-navy mb-3"><i className="bi bi-clock-history text-gold me-2"></i>Histórico do Diálogo</h5>
                <div className="d-flex flex-column gap-3" id="messages-history-list">
                  {messages.map((m) => (
                    <div 
                      key={m.id} 
                      className={`p-3 rounded-4 border ${m.sender.startsWith('Você') ? 'bg-gold-light border-warning align-self-end w-75' : 'bg-light border-secondary-subtle w-75'}`}
                      id={`message-item-${m.id}`}
                    >
                      <div className="d-flex justify-content-between align-items-center mb-2 small">
                        <strong className="text-navy">{m.sender}</strong>
                        <span className="text-muted">{m.date}</span>
                      </div>
                      <p className="m-0 small text-muted lh-relaxed">{m.text}</p>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          )}

          {/* TAB 3: NEW SOLICITATIONS / FILE EXTRACTION */}
          {activeTab === 'solicitacoes' && (
            <div className="row g-4" id="dashboard-tab-solicitacoes-content">
              {/* Form solicitation Column */}
              <div className="col-lg-6">
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                  <div className="bg-navy-dark text-white p-4">
                    <h4 className="h5 m-0 text-white font-serif"><i className="bi bi-file-earmark-plus me-2 text-gold"></i>Abrir Nova Solicitação</h4>
                    <p className="text-white-50 small m-0">Peça cópias de documentos, solicite agendamentos de reuniões ou envio de procurações.</p>
                  </div>
                  <div className="p-4 bg-white">
                    {solicitationSuccess && (
                      <div className="alert alert-success d-flex align-items-center gap-2 mb-4" role="alert" id="solicitation-success-alert">
                        <i className="bi bi-check-circle-fill"></i>
                        <span>Sua solicitação foi registrada no sistema eletrônico! Status atual: Em Análise.</span>
                      </div>
                    )}

                    <form onSubmit={handleSendSolicitation} id="dashboard-solicitation-form">
                      <div className="mb-3">
                        <label htmlFor="solicitation-type-select" className="form-label text-navy fw-semibold small">Tipo de Solicitação:</label>
                        <select 
                          className="form-select" 
                          id="solicitation-type-select"
                          value={solicitationType}
                          onChange={(e) => setSolicitationType(e.target.value)}
                        >
                          <option value="Reunião Virtual">Agendar Reunião Virtual (Teams/Meet)</option>
                          <option value="Cópia de Documentos">Solicitar Cópia Integral de Processo</option>
                          <option value="Envio de Comprovante">Enviar Comprovante Financeiro / Custas</option>
                          <option value="Declaração de Isenção">Declaração de Isenção Fiscal</option>
                          <option value="Outras Demandas">Outras Demandas Diversas</option>
                        </select>
                      </div>

                      <div className="mb-3">
                        <label htmlFor="solicitation-desc-area" className="form-label text-navy fw-semibold small">Explicação / Detalhes:</label>
                        <textarea 
                          className="form-control" 
                          id="solicitation-desc-area" 
                          rows={4} 
                          placeholder="Detalhe os horários desejados de reunião, ou quais documentos exatos precisa solicitar ao advogado titular..."
                          value={solicitationDesc}
                          onChange={(e) => setSolicitationDesc(e.target.value)}
                          required
                        />
                      </div>

                      <button type="submit" className="btn btn-gold w-100 py-3 text-uppercase" id="solicitation-submit-btn">
                        Registrar Solicitação <i className="bi bi-file-earmark-arrow-up ms-2"></i>
                      </button>
                    </form>
                  </div>
                </div>
              </div>

              {/* Solicitations list Column */}
              <div className="col-lg-6">
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden bg-white">
                  <div className="bg-light p-4 border-bottom">
                    <h5 className="font-serif text-navy m-0"><i className="bi bi-list-task text-gold me-2"></i>Minhas Solicitações Registradas</h5>
                  </div>
                  <div className="p-4 bg-white" id="solicitations-list">
                    <div className="d-flex flex-column gap-3">
                      {solicitations.map((sol) => (
                        <div key={sol.id} className="p-3 border rounded-3 bg-light" id={`solicitation-item-${sol.id}`}>
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="badge bg-navy-dark text-gold small px-2 py-1">{sol.tipo}</span>
                            <span className={`badge ${sol.status === 'Atendido' ? 'bg-success' : 'bg-warning'} text-white small px-2 py-1`}>
                              {sol.status}
                            </span>
                          </div>
                          <p className="m-0 text-navy fw-bold small">Protocolo #{sol.id} - Registrado em {sol.data}</p>
                          <p className="text-muted small m-0 mt-1">{sol.descricao}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
