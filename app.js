// ============================================
// Material Design CRUD Application
// ============================================

// Configuration
const CONFIG = {
  API_BASE_URL: 'http://localhost:8002',
  TOKEN_KEY: 'auth_token',
  PAGE_SIZE: 25,
  USE_MOCK_DATA: true  // Set to false to use real API
};

// ============================================
// API Service Layer
// ============================================

class APIService {
  constructor(baseURL) {
    this.baseURL = baseURL;
    this.token = localStorage.getItem(CONFIG.TOKEN_KEY);
  }

  setToken(token) {
    this.token = token;
    localStorage.setItem(CONFIG.TOKEN_KEY, token);
  }

  clearToken() {
    this.token = null;
    localStorage.removeItem(CONFIG.TOKEN_KEY);
  }

  getHeaders() {
    const headers = {
      'Content-Type': 'application/json'
    };

    if (this.token) {
      headers['Authorization'] = `Token ${this.token}`;
    }

    return headers;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...options.headers
      }
    };

    try {
      const response = await fetch(url, config);

      if (response.status === 401) {
        this.clearToken();
        app.showLogin();
        throw new Error('Não autorizado. Faça login novamente.');
      }

      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.detail || error.message || `Erro: ${response.status}`);
      }

      // Handle 204 No Content
      if (response.status === 204) {
        return null;
      }

      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  async login(username, password) {
    const data = await this.request('/api-token-auth/', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    });

    if (data.token) {
      this.setToken(data.token);
    }

    return data;
  }

  async list(entity, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = `/core/${entity}/${queryString ? '?' + queryString : ''}`;
    return await this.request(endpoint);
  }

  async get(entity, id) {
    return await this.request(`/core/${entity}/${id}/`);
  }

  async create(entity, data) {
    return await this.request(`/core/${entity}/`, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async update(entity, id, data) {
    return await this.request(`/core/${entity}/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  async delete(entity, id) {
    return await this.request(`/core/${entity}/${id}/`, {
      method: 'DELETE'
    });
  }

  async listDiscussao(entity, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = `/discussao/${entity}/${queryString ? '?' + queryString : ''}`;
    return await this.request(endpoint);
  }

  async getDiscussao(entity, id) {
    return await this.request(`/discussao/${entity}/${id}/`);
  }

  async createDiscussao(entity, data) {
    return await this.request(`/discussao/${entity}/`, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async updateDiscussao(entity, id, data) {
    return await this.request(`/discussao/${entity}/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  async deleteDiscussao(entity, id) {
    return await this.request(`/discussao/${entity}/${id}/`, {
      method: 'DELETE'
    });
  }

  async listEdital(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = `/edital/edital/${queryString ? '?' + queryString : ''}`;
    return await this.request(endpoint);
  }

  async getEdital(id) {
    return await this.request(`/edital/edital/${id}/`);
  }

  async createEdital(data) {
    return await this.request(`/edital/edital/`, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async updateEdital(id, data) {
    return await this.request(`/edital/edital/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  async deleteEdital(id) {
    return await this.request(`/edital/edital/${id}/`, {
      method: 'DELETE'
    });
  }
}

// ============================================
// Entity Schemas
// ============================================

const ENTITY_SCHEMAS = {
  agente: {
    title: 'Agentes',
    apiGroup: 'core',
    fields: {
      id: { label: 'ID', type: 'number', readonly: true },
      nome: { label: 'Nome', type: 'text', maxLength: 300 },
      contato: { label: 'Contato', type: 'text', maxLength: 300 },
      papel: { label: 'Papel', type: 'select', options: ['QUESTIONANTE', 'RESPONDENTE'] }
    },
    displayFields: ['id', 'nome', 'contato', 'papel']
  },
  artificial: {
    title: 'Agentes Artificiais',
    apiGroup: 'core',
    fields: {
      id: { label: 'ID', type: 'number', readonly: true },
      nome: { label: 'Nome', type: 'text', maxLength: 300 },
      contato: { label: 'Contato', type: 'text', maxLength: 300 },
      papel: { label: 'Papel', type: 'select', options: ['QUESTIONANTE', 'RESPONDENTE'] },
      modelo: { label: 'Modelo', type: 'text', maxLength: 300 }
    },
    displayFields: ['id', 'nome', 'contato', 'papel', 'modelo']
  },
  humano: {
    title: 'Agentes Humanos',
    apiGroup: 'core',
    fields: {
      id: { label: 'ID', type: 'number', readonly: true },
      nome: { label: 'Nome', type: 'text', maxLength: 300 },
      contato: { label: 'Contato', type: 'text', maxLength: 300 },
      papel: { label: 'Papel', type: 'select', options: ['QUESTIONANTE', 'RESPONDENTE'] }
    },
    displayFields: ['id', 'nome', 'contato', 'papel']
  },
  responsavel: {
    title: 'Responsáveis',
    apiGroup: 'core',
    fields: {
      id: { label: 'ID', type: 'number', readonly: true },
      nome: { label: 'Nome', type: 'text', maxLength: 300 },
      contato: { label: 'Contato', type: 'text', maxLength: 300 },
      papel: { label: 'Papel', type: 'select', options: ['QUESTIONANTE', 'RESPONDENTE'] }
    },
    displayFields: ['id', 'nome', 'contato', 'papel']
  },
  organizacao: {
    title: 'Organizações',
    apiGroup: 'core',
    fields: {
      id: { label: 'ID', type: 'number', readonly: true },
      nome: { label: 'Nome', type: 'text', maxLength: 300 }
    },
    displayFields: ['id', 'nome']
  },
  unidadeorganizacional: {
    title: 'Unidades Organizacionais',
    apiGroup: 'core',
    fields: {
      id: { label: 'ID', type: 'number', readonly: true },
      nome: { label: 'Nome', type: 'text', maxLength: 300 },
      telefone: { label: 'Telefone', type: 'text', maxLength: 300 },
      organizacao_responsavel: { label: 'Organização Responsável', type: 'number' },
      responsavel: { label: 'Responsável', type: 'text' }
    },
    displayFields: ['id', 'nome', 'telefone']
  },
  itemconhecimento: {
    title: 'Itens de Conhecimento',
    apiGroup: 'core',
    fields: {
      id: { label: 'ID', type: 'number', readonly: true },
      nome: { label: 'Nome', type: 'text', maxLength: 300 },
      metadata: { label: 'Metadata', type: 'json' },
      setor_responsavel: { label: 'Setor Responsável', type: 'number' }
    },
    displayFields: ['id', 'nome']
  },
  conversa: {
    title: 'Conversas',
    apiGroup: 'discussao',
    fields: {
      id: { label: 'ID', type: 'number', readonly: true },
      session_id: { label: 'Session ID', type: 'text', maxLength: 255 },
      iniciada_em: { label: 'Iniciada em', type: 'datetime', readonly: true },
      encerrada_em: { label: 'Encerrada em', type: 'datetime' },
      ultima_mensagem_em: { label: 'Última Mensagem', type: 'datetime' },
      questionador: { label: 'Questionador', type: 'text' },
      respondente: { label: 'Respondente', type: 'number' }
    },
    displayFields: ['id', 'session_id', 'iniciada_em', 'encerrada_em']
  },
  mensagem: {
    title: 'Mensagens',
    apiGroup: 'discussao',
    fields: {
      id: { label: 'ID', type: 'number', readonly: true },
      texto: { label: 'Texto', type: 'textarea', maxLength: 8000 },
      payload: { label: 'Payload', type: 'json' },
      criada_em: { label: 'Criada em', type: 'datetime', readonly: true },
      conversa: { label: 'Conversa', type: 'number' },
      autor: { label: 'Autor', type: 'number' }
    },
    displayFields: ['id', 'texto', 'criada_em']
  },
  edital: {
    title: 'Editais',
    apiGroup: 'edital',
    fields: {
      id: { label: 'ID', type: 'number', readonly: true },
      nome: { label: 'Nome', type: 'text', maxLength: 300 },
      numero: { label: 'Número', type: 'text', maxLength: 7, required: true },
      status: { label: 'Status', type: 'select', options: ['ABERTO', 'EM_ANDAMENTO', 'ENCERRADO'] },
      metadata: { label: 'Metadata', type: 'json' },
      setor_responsavel: { label: 'Setor Responsável', type: 'number' }
    },
    displayFields: ['id', 'nome', 'numero', 'status']
  }
};

// ============================================
// Application Class
// ============================================

class Application {
  constructor() {
    // Use mock API if enabled, otherwise use real API
    this.api = CONFIG.USE_MOCK_DATA
      ? new MockAPIService()
      : new APIService(CONFIG.API_BASE_URL);
    this.currentEntity = null;
    this.currentPage = 1;
    this.pageSize = CONFIG.PAGE_SIZE;
    this.searchTerm = '';
    this.currentData = [];
    this.totalCount = 0;
    this.editingId = null;

    this.initializeElements();
    this.attachEventListeners();
    this.checkAuth();
  }

  initializeElements() {
    // Navigation
    this.menuButton = document.getElementById('menuButton');
    this.navDrawer = document.getElementById('navDrawer');
    this.mainContent = document.getElementById('mainContent');
    this.navItems = document.querySelectorAll('.nav-item');

    // Views
    this.dashboardView = document.getElementById('dashboardView');
    this.entityView = document.getElementById('entityView');

    // Entity View Elements
    this.entityTitle = document.getElementById('entityTitle');
    this.createButton = document.getElementById('createButton');
    this.searchInput = document.getElementById('searchInput');
    this.pageSizeSelect = document.getElementById('pageSizeSelect');
    this.tableHead = document.getElementById('tableHead');
    this.tableBody = document.getElementById('tableBody');
    this.pagination = document.getElementById('pagination');
    this.fab = document.getElementById('fab');

    // Modal
    this.modalOverlay = document.getElementById('modalOverlay');
    this.modalTitle = document.getElementById('modalTitle');
    this.modalClose = document.getElementById('modalClose');
    this.cancelButton = document.getElementById('cancelButton');
    this.entityForm = document.getElementById('entityForm');

    // Login
    this.loginModal = document.getElementById('loginModal');
    this.loginForm = document.getElementById('loginForm');
    this.loginError = document.getElementById('loginError');

    // UI Elements
    this.loadingOverlay = document.getElementById('loadingOverlay');
    this.snackbar = document.getElementById('snackbar');
  }

  attachEventListeners() {
    // Menu toggle
    this.menuButton.addEventListener('click', () => this.toggleMenu());

    // Navigation items
    this.navItems.forEach(item => {
      item.addEventListener('click', (e) => {
        const entity = e.currentTarget.dataset.entity;
        this.navigateTo(entity);
      });
    });

    // Create button
    this.createButton.addEventListener('click', () => this.openCreateModal());
    this.fab.addEventListener('click', () => this.openCreateModal());

    // Search
    this.searchInput.addEventListener('input', (e) => {
      this.searchTerm = e.target.value;
      this.debounce(() => this.loadEntityData(), 500);
    });

    // Page size
    this.pageSizeSelect.addEventListener('change', (e) => {
      this.pageSize = parseInt(e.target.value);
      this.currentPage = 1;
      this.loadEntityData();
    });

    // Modal
    this.modalClose.addEventListener('click', () => this.closeModal());
    this.cancelButton.addEventListener('click', () => this.closeModal());
    this.modalOverlay.addEventListener('click', (e) => {
      if (e.target === this.modalOverlay) {
        this.closeModal();
      }
    });

    // Form submit
    this.entityForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleFormSubmit();
    });

    // Login
    this.loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleLogin();
    });
  }

  debounceTimer = null;
  debounce(func, wait) {
    clearTimeout(this.debounceTimer);
    this.debounceTimer = setTimeout(func, wait);
  }

  toggleMenu() {
    this.navDrawer.classList.toggle('closed');
    this.mainContent.classList.toggle('expanded');
  }

  checkAuth() {
    if (this.api.token) {
      this.hideLogin();
      this.loadDashboardStats();
    } else {
      this.showLogin();
    }
  }

  showLogin() {
    this.loginModal.classList.add('active');
  }

  hideLogin() {
    this.loginModal.classList.remove('active');
  }

  async handleLogin() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    this.loginError.classList.add('hidden');
    this.showLoading();

    try {
      await this.api.login(username, password);
      this.hideLogin();
      this.hideLoading();
      this.showSnackbar('Login realizado com sucesso!', 'success');
      this.loadDashboardStats();
    } catch (error) {
      this.hideLoading();
      this.loginError.textContent = error.message;
      this.loginError.classList.remove('hidden');
    }
  }

  async loadDashboardStats() {
    try {
      const [agentes, organizacoes, conversas, editais] = await Promise.all([
        this.api.list('agente', { page_size: 1 }).catch(() => ({ count: 0 })),
        this.api.list('organizacao', { page_size: 1 }).catch(() => ({ count: 0 })),
        this.api.listDiscussao('conversa', { page_size: 1 }).catch(() => ({ count: 0 })),
        this.api.listEdital({ page_size: 1 }).catch(() => ({ count: 0 }))
      ]);

      document.getElementById('countAgentes').textContent = agentes.count || 0;
      document.getElementById('countOrganizacoes').textContent = organizacoes.count || 0;
      document.getElementById('countConversas').textContent = conversas.count || 0;
      document.getElementById('countEditais').textContent = editais.count || 0;
    } catch (error) {
      console.error('Error loading dashboard stats:', error);
    }
  }

  navigateTo(entity) {
    // Update active nav item
    this.navItems.forEach(item => item.classList.remove('active'));
    const activeItem = document.querySelector(`[data-entity="${entity}"]`);
    if (activeItem) {
      activeItem.classList.add('active');
    }

    if (entity === 'dashboard') {
      this.showDashboard();
    } else {
      this.showEntity(entity);
    }

    // Close menu on mobile
    if (window.innerWidth <= 960) {
      this.navDrawer.classList.add('closed');
      this.mainContent.classList.add('expanded');
    }
  }

  showDashboard() {
    this.currentEntity = null;
    this.dashboardView.classList.remove('hidden');
    this.entityView.classList.add('hidden');
    this.fab.classList.add('hidden');
    this.loadDashboardStats();
  }

  showEntity(entity) {
    this.currentEntity = entity;
    this.currentPage = 1;
    this.searchTerm = '';
    this.searchInput.value = '';

    this.dashboardView.classList.add('hidden');
    this.entityView.classList.remove('hidden');
    this.fab.classList.remove('hidden');

    const schema = ENTITY_SCHEMAS[entity];
    this.entityTitle.textContent = schema.title;

    this.loadEntityData();
  }

  async loadEntityData() {
    if (!this.currentEntity) return;

    const schema = ENTITY_SCHEMAS[this.currentEntity];
    this.showLoading();

    try {
      const params = {
        page: this.currentPage,
        page_size: this.pageSize
      };

      if (this.searchTerm) {
        params.search = this.searchTerm;
      }

      let response;
      if (schema.apiGroup === 'core') {
        response = await this.api.list(this.currentEntity, params);
      } else if (schema.apiGroup === 'discussao') {
        response = await this.api.listDiscussao(this.currentEntity, params);
      } else if (schema.apiGroup === 'edital') {
        response = await this.api.listEdital(params);
      }

      this.currentData = response.results || [];
      this.totalCount = response.count || 0;

      this.renderTable();
      this.renderPagination();
      this.hideLoading();
    } catch (error) {
      this.hideLoading();
      this.showSnackbar(error.message, 'error');
    }
  }

  renderTable() {
    const schema = ENTITY_SCHEMAS[this.currentEntity];

    // Render headers
    const headers = schema.displayFields.map(field => {
      const fieldSchema = schema.fields[field];
      return `<th>${fieldSchema.label}</th>`;
    }).join('');

    this.tableHead.innerHTML = `
      <tr>
        ${headers}
        <th style="width: 120px;">Ações</th>
      </tr>
    `;

    // Render rows
    if (this.currentData.length === 0) {
      this.tableBody.innerHTML = `
        <tr>
          <td colspan="${schema.displayFields.length + 1}" class="text-center">
            Nenhum registro encontrado
          </td>
        </tr>
      `;
      return;
    }

    const rows = this.currentData.map(item => {
      const cells = schema.displayFields.map(field => {
        let value = item[field];

        // Handle nested objects
        if (typeof value === 'object' && value !== null) {
          value = value.nome || value.id || JSON.stringify(value);
        }

        // Handle null/undefined
        if (value === null || value === undefined) {
          value = '-';
        }

        // Format dates
        if (schema.fields[field].type === 'datetime' && value !== '-') {
          value = new Date(value).toLocaleString('pt-BR');
        }

        return `<td>${value}</td>`;
      }).join('');

      return `
        <tr>
          ${cells}
          <td>
            <div class="table-actions">
              <button class="btn-icon" onclick="app.editItem(${item.id})" title="Editar">
                <span class="material-icons">edit</span>
              </button>
              <button class="btn-icon" onclick="app.deleteItem(${item.id})" title="Excluir">
                <span class="material-icons">delete</span>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join('');

    this.tableBody.innerHTML = rows;
  }

  renderPagination() {
    const totalPages = Math.ceil(this.totalCount / this.pageSize);

    if (totalPages <= 1) {
      this.pagination.innerHTML = '';
      return;
    }

    let buttons = [];

    // Previous button
    buttons.push(`
      <button class="pagination-button" ${this.currentPage === 1 ? 'disabled' : ''} 
              onclick="app.goToPage(${this.currentPage - 1})">
        <span class="material-icons">chevron_left</span>
      </button>
    `);

    // Page numbers
    const maxButtons = 5;
    let startPage = Math.max(1, this.currentPage - Math.floor(maxButtons / 2));
    let endPage = Math.min(totalPages, startPage + maxButtons - 1);

    if (endPage - startPage < maxButtons - 1) {
      startPage = Math.max(1, endPage - maxButtons + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      buttons.push(`
        <button class="pagination-button ${i === this.currentPage ? 'active' : ''}" 
                onclick="app.goToPage(${i})">
          ${i}
        </button>
      `);
    }

    // Next button
    buttons.push(`
      <button class="pagination-button" ${this.currentPage === totalPages ? 'disabled' : ''} 
              onclick="app.goToPage(${this.currentPage + 1})">
        <span class="material-icons">chevron_right</span>
      </button>
    `);

    this.pagination.innerHTML = buttons.join('');
  }

  goToPage(page) {
    this.currentPage = page;
    this.loadEntityData();
  }

  openCreateModal() {
    this.editingId = null;
    this.modalTitle.textContent = `Novo ${ENTITY_SCHEMAS[this.currentEntity].title}`;
    this.renderForm();
    this.modalOverlay.classList.add('active');
  }

  async editItem(id) {
    this.editingId = id;
    this.modalTitle.textContent = `Editar ${ENTITY_SCHEMAS[this.currentEntity].title}`;

    this.showLoading();

    try {
      const schema = ENTITY_SCHEMAS[this.currentEntity];
      let item;

      if (schema.apiGroup === 'core') {
        item = await this.api.get(this.currentEntity, id);
      } else if (schema.apiGroup === 'discussao') {
        item = await this.api.getDiscussao(this.currentEntity, id);
      } else if (schema.apiGroup === 'edital') {
        item = await this.api.getEdital(id);
      }

      this.renderForm(item);
      this.modalOverlay.classList.add('active');
      this.hideLoading();
    } catch (error) {
      this.hideLoading();
      this.showSnackbar(error.message, 'error');
    }
  }

  async deleteItem(id) {
    if (!confirm('Tem certeza que deseja excluir este item?')) {
      return;
    }

    this.showLoading();

    try {
      const schema = ENTITY_SCHEMAS[this.currentEntity];

      if (schema.apiGroup === 'core') {
        await this.api.delete(this.currentEntity, id);
      } else if (schema.apiGroup === 'discussao') {
        await this.api.deleteDiscussao(this.currentEntity, id);
      } else if (schema.apiGroup === 'edital') {
        await this.api.deleteEdital(id);
      }

      this.showSnackbar('Item excluído com sucesso!', 'success');
      this.loadEntityData();
    } catch (error) {
      this.hideLoading();
      this.showSnackbar(error.message, 'error');
    }
  }

  renderForm(data = {}) {
    const schema = ENTITY_SCHEMAS[this.currentEntity];

    const formFields = Object.entries(schema.fields)
      .filter(([key, field]) => !field.readonly)
      .map(([key, field]) => {
        const value = data[key] || '';

        let input = '';

        if (field.type === 'select') {
          const options = field.options.map(opt =>
            `<option value="${opt}" ${value === opt ? 'selected' : ''}>${opt}</option>`
          ).join('');
          input = `
            <select class="form-select" name="${key}" ${field.required ? 'required' : ''}>
              <option value="">Selecione...</option>
              ${options}
            </select>
          `;
        } else if (field.type === 'textarea') {
          input = `
            <textarea class="form-textarea" name="${key}" 
                      ${field.required ? 'required' : ''}
                      ${field.maxLength ? `maxlength="${field.maxLength}"` : ''}>${value}</textarea>
          `;
        } else if (field.type === 'json') {
          const jsonValue = typeof value === 'object' ? JSON.stringify(value, null, 2) : value;
          input = `
            <textarea class="form-textarea" name="${key}" 
                      placeholder='{"key": "value"}'>${jsonValue}</textarea>
          `;
        } else {
          input = `
            <input type="${field.type === 'datetime' ? 'datetime-local' : field.type}" 
                   class="form-input" name="${key}" value="${value}"
                   ${field.required ? 'required' : ''}
                   ${field.maxLength ? `maxlength="${field.maxLength}"` : ''}>
          `;
        }

        return `
          <div class="form-group">
            <label class="form-label" for="${key}">
              ${field.label}${field.required ? ' *' : ''}
            </label>
            ${input}
          </div>
        `;
      }).join('');

    this.entityForm.innerHTML = formFields;
  }

  async handleFormSubmit() {
    const formData = new FormData(this.entityForm);
    const data = {};

    for (let [key, value] of formData.entries()) {
      const field = ENTITY_SCHEMAS[this.currentEntity].fields[key];

      // Handle JSON fields
      if (field.type === 'json' && value) {
        try {
          data[key] = JSON.parse(value);
        } catch (e) {
          this.showSnackbar(`Erro no campo ${field.label}: JSON inválido`, 'error');
          return;
        }
      }
      // Handle number fields
      else if (field.type === 'number' && value) {
        data[key] = parseInt(value);
      }
      // Handle empty values
      else if (value === '') {
        data[key] = null;
      }
      else {
        data[key] = value;
      }
    }

    this.showLoading();

    try {
      const schema = ENTITY_SCHEMAS[this.currentEntity];

      if (this.editingId) {
        // Update
        if (schema.apiGroup === 'core') {
          await this.api.update(this.currentEntity, this.editingId, data);
        } else if (schema.apiGroup === 'discussao') {
          await this.api.updateDiscussao(this.currentEntity, this.editingId, data);
        } else if (schema.apiGroup === 'edital') {
          await this.api.updateEdital(this.editingId, data);
        }
        this.showSnackbar('Item atualizado com sucesso!', 'success');
      } else {
        // Create
        if (schema.apiGroup === 'core') {
          await this.api.create(this.currentEntity, data);
        } else if (schema.apiGroup === 'discussao') {
          await this.api.createDiscussao(this.currentEntity, data);
        } else if (schema.apiGroup === 'edital') {
          await this.api.createEdital(data);
        }
        this.showSnackbar('Item criado com sucesso!', 'success');
      }

      this.closeModal();
      this.loadEntityData();
    } catch (error) {
      this.hideLoading();
      this.showSnackbar(error.message, 'error');
    }
  }

  closeModal() {
    this.modalOverlay.classList.remove('active');
    this.entityForm.reset();
    this.editingId = null;
  }

  showLoading() {
    this.loadingOverlay.classList.remove('hidden');
  }

  hideLoading() {
    this.loadingOverlay.classList.add('hidden');
  }

  showSnackbar(message, type = 'info') {
    this.snackbar.className = `snackbar ${type}`;
    document.getElementById('snackbarMessage').textContent = message;
    this.snackbar.classList.add('active');

    setTimeout(() => {
      this.snackbar.classList.remove('active');
    }, 3000);
  }
}

// ============================================
// Initialize Application
// ============================================

let app;

document.addEventListener('DOMContentLoaded', () => {
  app = new Application();
});
