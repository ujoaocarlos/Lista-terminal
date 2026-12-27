const elements = {
    body: document.body,
    taskList: document.getElementById("taskList"),
    emptyState: document.getElementById("emptyState"),
    emptyTitle: document.getElementById("emptyTitle"),
    emptyMessage: document.getElementById("emptyMessage"),
    taskModal: document.getElementById("taskModal"),
    taskForm: document.getElementById("taskForm"),
    taskTitle: document.getElementById("taskTitle"),
    taskDescription: document.getElementById("taskDescription"),
    taskDueDate: document.getElementById("taskDueDate"),
    taskPriority: document.getElementById("taskPriority"),
    taskTags: document.getElementById("taskTags"),
    modalTitle: document.getElementById("modalTitle"),
    quickTaskInput: document.getElementById("quickTaskInput"),
    notification: document.getElementById("notification"),
    pageTitle: document.getElementById("pageTitle"),
    pageSubtitle: document.getElementById("pageSubtitle"),
    listTitle: document.getElementById("listTitle"),
    listHint: document.getElementById("listHint"),
    currentDate: document.getElementById("currentDate"),
    progressText: document.getElementById("progressText"),
    progressBar: document.getElementById("progressBar"),
    progressMessage: document.getElementById("progressMessage"),
    financeView: document.getElementById("financeView"),
    financeModal: document.getElementById("financeModal"),
    financeForm: document.getElementById("financeForm"),
    financeMonth: document.getElementById("financeMonth"),
    transactionList: document.getElementById("transactionList"),
    financeEmptyState: document.getElementById("financeEmptyState"),
    transactionTypeFilter: document.getElementById("transactionTypeFilter"),
    budgetInput: document.getElementById("budgetInput"),
    budgetSpent: document.getElementById("budgetSpent"),
    budgetLimit: document.getElementById("budgetLimit"),
    budgetBar: document.getElementById("budgetBar"),
    budgetMessage: document.getElementById("budgetMessage"),
    categoryChart: document.getElementById("categoryChart"),
    financeBalance: document.getElementById("financeBalance"),
    financeIncome: document.getElementById("financeIncome"),
    financeExpenses: document.getElementById("financeExpenses"),
    financeIncomeCount: document.getElementById("financeIncomeCount"),
    financeExpenseCount: document.getElementById("financeExpenseCount"),
    dashboardPeriod: document.getElementById("dashboardPeriod"),
    dailyAverage: document.getElementById("dailyAverage"),
    dailyAverageNote: document.getElementById("dailyAverageNote"),
    topCategory: document.getElementById("topCategory"),
    topCategoryAmount: document.getElementById("topCategoryAmount"),
    topExpense: document.getElementById("topExpense"),
    topExpenseAmount: document.getElementById("topExpenseAmount"),
    trendChart: document.getElementById("trendChart"),
    trendLabels: document.getElementById("trendLabels"),
    comparisonLabel: document.getElementById("comparisonLabel"),
    comparisonValue: document.getElementById("comparisonValue"),
    comparisonDirection: document.getElementById("comparisonDirection"),
    comparisonBar: document.getElementById("comparisonBar"),
    currentMonthSpent: document.getElementById("currentMonthSpent"),
    previousMonthSpent: document.getElementById("previousMonthSpent"),
    scheduleView: document.getElementById("scheduleView"),
    scheduleModal: document.getElementById("scheduleModal"),
    scheduleForm: document.getElementById("scheduleForm"),
    scheduleModalTitle: document.getElementById("scheduleModalTitle"),
    scheduleDay: document.getElementById("scheduleDay"),
    scheduleCategory: document.getElementById("scheduleCategory"),
    scheduleStart: document.getElementById("scheduleStart"),
    scheduleEnd: document.getElementById("scheduleEnd"),
    scheduleTitle: document.getElementById("scheduleTitle"),
    scheduleDesc: document.getElementById("scheduleDesc"),
    scheduleModeLabel: document.getElementById("scheduleModeLabel"),
    scheduleKpis: document.getElementById("scheduleKpis"),
    schedulePosBadge: document.getElementById("schedulePosBadge"),
    schedulePosGrid: document.getElementById("schedulePosGrid"),
    scheduleFilters: document.getElementById("scheduleFilters"),
    scheduleDayTabs: document.getElementById("scheduleDayTabs"),
    scheduleBoard: document.getElementById("scheduleBoard"),
    scheduleCsCutoff: document.getElementById("scheduleCsCutoff"),
    scheduleNavCount: document.getElementById("scheduleNavCount")
};

const counts = {
    today: document.getElementById("todayCount"),
    upcoming: document.getElementById("upcomingCount"),
    completed: document.getElementById("completedCount"),
    all: document.getElementById("allCount"),
    open: document.getElementById("openTotal"),
    todayTotal: document.getElementById("todayTotal"),
    done: document.getElementById("doneTotal")
};

const authElements = {
    screen: document.getElementById("authScreen"),
    form: document.getElementById("authForm"),
    title: document.getElementById("authTitle"),
    subtitle: document.getElementById("authSubtitle"),
    email: document.getElementById("authEmail"),
    password: document.getElementById("authPassword"),
    submit: document.getElementById("authSubmit"),
    message: document.getElementById("authMessage"),
    toggle: document.getElementById("toggleAuthMode"),
    forgot: document.getElementById("forgotPassword"),
    resend: document.getElementById("resendConfirmation"),
    setup: document.getElementById("authSetup"),
    logout: document.getElementById("logoutButton"),
    google: document.getElementById("googleAuth")
};

const supabaseConfig = window.SUPABASE_CONFIG || {};
const hasSupabaseConfig = Boolean(window.supabase && supabaseConfig.url && supabaseConfig.anonKey && !supabaseConfig.url.startsWith("COLE_"));
const supabaseClient = hasSupabaseConfig ? window.supabase.createClient(supabaseConfig.url, supabaseConfig.anonKey) : null;
const authRedirectUrl = supabaseConfig.siteUrl || `${window.location.origin}${window.location.pathname}`;

const SCHEDULE_DAYS = [
    { id: "seg", short: "Seg", name: "Segunda-feira", jsDay: 1, group: "workweek", subtitle: "Expediente 07:30–18h · Treino A" },
    { id: "ter", short: "Ter", name: "Terça-feira", jsDay: 2, group: "workweek", subtitle: "Expediente 07:30–18h · Treino B" },
    { id: "qua", short: "Qua", name: "Quarta-feira", jsDay: 3, group: "workweek", subtitle: "Descanso da academia · +CS2" },
    { id: "qui", short: "Qui", name: "Quinta-feira", jsDay: 4, group: "workweek", subtitle: "Expediente 07:30–18h · Treino C" },
    { id: "sex", short: "Sex", name: "Sexta-feira", jsDay: 5, group: "weekend", subtitle: "Trabalho até 12h · Noite livre" },
    { id: "sab", short: "Sáb", name: "Sábado", jsDay: 6, group: "weekend", subtitle: "Estudo + 5º treino pela manhã" },
    { id: "dom", short: "Dom", name: "Domingo", jsDay: 0, group: "weekend", subtitle: "Descanso real · Zero aula pesada" }
];

const SCHEDULE_CATEGORIES = {
    meditacao: { label: "Meditação", filterGroup: "meditacao", tag: "meditação", priority: "high", trackable: true },
    trabalho: { label: "Trabalho", filterGroup: "trabalho", tag: "trabalho", priority: "normal", trackable: true },
    pos1: { label: "Pós 1", filterGroup: "pos", tag: "pós-graduação", priority: "high", trackable: true },
    pos2: { label: "Pós 2", filterGroup: "pos", tag: "pós-graduação", priority: "high", trackable: true },
    pos3: { label: "Pós 3", filterGroup: "pos", tag: "pós-graduação", priority: "high", trackable: true },
    posplan: { label: "Planejamento", filterGroup: "pos", tag: "pós-graduação", priority: "normal", trackable: true },
    academia: { label: "Academia", filterGroup: "academia", tag: "academia", priority: "normal", trackable: true },
    cs2: { label: "CS2", filterGroup: "cs2", tag: "cs2", priority: "low", trackable: true },
    rotina: { label: "Rotina", filterGroup: "rotina", tag: "rotina", priority: "low", trackable: false },
    lazer: { label: "Lazer", filterGroup: "rotina", tag: "lazer", priority: "low", trackable: false }
};

const SCHEDULE_FILTERS = [
    { id: "all", label: "Tudo" },
    { id: "meditacao", label: "Meditação" },
    { id: "pos", label: "3 Pós-Graduações" },
    { id: "academia", label: "Academia" },
    { id: "cs2", label: "CS2" },
    { id: "trabalho", label: "Trabalho" },
    { id: "rotina", label: "Rotina & Lazer" }
];

const DEFAULT_POS_NAMES = {
    pos1: "Pós 1: PHP / Java",
    pos2: "Pós 2: Full Stack",
    pos3: "Pós 3: Programação"
};

let activeUserId = null;
let tasks = loadTasks();
let transactions = loadTransactions();
let budgets = loadBudgets();
let scheduleState = loadScheduleState();
let currentFilter = "today";
let currentView = "tasks";
let editingTaskId = null;
let editingScheduleRef = null;
let editingPosKey = null;
let toastTimer;
let lastFocusedElement = null;

initializeTheme();
initializeDate();
initializeEvents();
render();
renderFinance();
renderSchedule();
initializeAuth();

function loadTasks() {
    try {
        const savedTasks = JSON.parse(localStorage.getItem(storageKey("tarefas"))) || [];
        return savedTasks.map(normalizeTask);
    } catch {
        return [];
    }
}

function loadTransactions() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey("financas-pessoais"))) || [];
        return saved.map((item) => ({
            id: item.id || Date.now() + Math.random(),
            description: item.description || "Sem descrição",
            amount: Number(item.amount) || 0,
            type: item.type === "income" ? "income" : "expense",
            date: item.date || todayKey(),
            category: item.category || "Outros",
            payment: item.payment || ""
        }));
    } catch {
        return [];
    }
}

function loadBudgets() {
    try {
        return JSON.parse(localStorage.getItem(storageKey("orcamentos-pessoais"))) || {};
    } catch {
        return {};
    }
}

function normalizeTask(task) {
    return {
        id: task.id || Date.now() + Math.random(),
        title: task.title || task.descricao || "Sem título",
        description: task.description || "",
        dueDate: task.dueDate || todayKey(),
        priority: task.priority || "normal",
        tags: Array.isArray(task.tags) ? task.tags : [],
        completed: task.completed ?? task.concluida ?? false,
        createdAt: task.createdAt || new Date().toISOString()
    };
}

function initializeEvents() {
    document.querySelectorAll(".app-nav").forEach((button) => {
        button.addEventListener("click", () => switchView(button.dataset.view));
    });

    document.querySelectorAll(".nav-item").forEach((button) => {
        if (!button.dataset.filter) return;
        button.addEventListener("click", () => {
            currentFilter = button.dataset.filter;
            document.querySelectorAll(".task-filters .nav-item").forEach((item) => item.classList.remove("active"));
            button.classList.add("active");
            if (currentView !== "tasks") switchView("tasks");
            render();
        });
    });

    document.getElementById("openTaskModal").addEventListener("click", () => openModal());
    document.getElementById("emptyAddButton").addEventListener("click", () => openModal());
    document.getElementById("closeTaskModal").addEventListener("click", closeModal);
    document.getElementById("cancelTask").addEventListener("click", closeModal);
    document.getElementById("taskModal").addEventListener("click", (event) => {
        if (event.target === elements.taskModal) closeModal();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !elements.taskModal.hidden) closeModal();
        if (event.key === "Escape" && !elements.financeModal.hidden) closeFinanceModal();
        if (event.key === "Escape" && !elements.scheduleModal.hidden) closeScheduleModal();
    });

    elements.taskForm.addEventListener("submit", saveTaskFromForm);
    document.getElementById("quickAddButton").addEventListener("click", addQuickTask);
    elements.quickTaskInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") addQuickTask();
    });
    document.getElementById("clearCompleted").addEventListener("click", clearCompleted);
    document.getElementById("themeToggle").addEventListener("click", toggleTheme);
    document.getElementById("openFinanceModal").addEventListener("click", () => openFinanceModal());
    document.getElementById("emptyFinanceAdd").addEventListener("click", () => openFinanceModal());
    document.getElementById("closeFinanceModal").addEventListener("click", closeFinanceModal);
    document.getElementById("cancelFinance").addEventListener("click", closeFinanceModal);
    elements.financeModal.addEventListener("click", (event) => {
        if (event.target === elements.financeModal) closeFinanceModal();
    });
    elements.financeForm.addEventListener("submit", saveTransaction);
    elements.financeMonth.addEventListener("change", renderFinance);
    elements.transactionTypeFilter.addEventListener("change", renderFinance);
    document.getElementById("saveBudget").addEventListener("click", saveBudget);
    document.getElementById("exportFinance").addEventListener("click", exportFinance);
    authElements.form.addEventListener("submit", handleAuthSubmit);
    authElements.toggle.addEventListener("click", toggleAuthMode);
    authElements.forgot.addEventListener("click", sendPasswordReset);
    authElements.resend.addEventListener("click", resendConfirmation);
    authElements.google.addEventListener("click", signInWithGoogle);
    authElements.logout.addEventListener("click", logout);

    document.querySelectorAll("[data-schedule-mode]").forEach((button) => {
        button.addEventListener("click", () => setScheduleMode(button.dataset.scheduleMode));
    });
    document.querySelectorAll("[data-schedule-layout]").forEach((button) => {
        button.addEventListener("click", () => setScheduleLayout(button.dataset.scheduleLayout));
    });
    document.getElementById("openScheduleModal").addEventListener("click", () => openScheduleModal());
    document.getElementById("closeScheduleModal").addEventListener("click", closeScheduleModal);
    document.getElementById("cancelSchedule").addEventListener("click", closeScheduleModal);
    elements.scheduleModal.addEventListener("click", (event) => {
        if (event.target === elements.scheduleModal) closeScheduleModal();
    });
    elements.scheduleForm.addEventListener("submit", saveScheduleBlock);
    document.getElementById("resetScheduleChecks").addEventListener("click", resetScheduleChecks);
    document.getElementById("restoreDefaultSchedule").addEventListener("click", restoreDefaultSchedule);
    document.getElementById("syncTodayToTasks").addEventListener("click", syncTodayScheduleToTasks);

    let scheduleLastMobile = window.innerWidth <= 600;
    window.addEventListener("resize", () => {
        const nowMobile = window.innerWidth <= 600;
        if (nowMobile !== scheduleLastMobile && !editingPosKey) {
            scheduleLastMobile = nowMobile;
            if (currentView === "schedule") renderSchedule();
        }
    });
}

async function initializeAuth() {
    if (!supabaseClient) return;
    authElements.screen.hidden = false;
    document.querySelector(".app-shell").hidden = true;
    authElements.setup.hidden = true;
    const { data } = await supabaseClient.auth.getSession();
    updateAuthState(data.session);
    supabaseClient.auth.onAuthStateChange((_event, session) => updateAuthState(session));
}

function updateAuthState(session) {
    const isAuthenticated = Boolean(session);
    const nextUserId = session?.user?.id || null;
    const userChanged = activeUserId !== nextUserId;
    activeUserId = nextUserId;
    authElements.screen.hidden = isAuthenticated;
    document.querySelector(".app-shell").hidden = !isAuthenticated;
    authElements.logout.hidden = !isAuthenticated;
    if (isAuthenticated) {
        authElements.email.value = "";
        authElements.password.value = "";
    }
    if (userChanged) {
        tasks = loadTasks();
        transactions = loadTransactions();
        budgets = loadBudgets();
        scheduleState = loadScheduleState();
        render();
        renderFinance();
        renderSchedule();
    }
}

async function handleAuthSubmit(event) {
    event.preventDefault();
    if (!supabaseClient) {
        showAuthMessage("Configure o Supabase em supabase-config.js antes de entrar.");
        authElements.setup.hidden = false;
        return;
    }
    setAuthBusy(true);
    const email = authElements.email.value.trim();
    const password = authElements.password.value;
    const result = authMode === "login"
        ? await supabaseClient.auth.signInWithPassword({ email, password })
        : await supabaseClient.auth.signUp({ email, password, options: { emailRedirectTo: authRedirectUrl } });
    setAuthBusy(false);
    if (result.error) {
        showAuthMessage(formatAuthError(result.error));
        return;
    }
    if (authMode === "signup" && !result.data.session) {
        showAuthMessage("Conta criada. Confirme seu e-mail pelo link enviado pelo Supabase e depois entre.", "success");
        return;
    }
    showAuthMessage("Login realizado.", "success");
}

let authMode = "login";

function toggleAuthMode() {
    authMode = authMode === "login" ? "signup" : "login";
    const isSignup = authMode === "signup";
    authElements.title.textContent = isSignup ? "Criar sua conta" : "Entrar na sua conta";
    authElements.subtitle.textContent = isSignup ? "Crie seu espaço pessoal para sincronizar seus dados." : "Acesse suas tarefas, cronograma e finanças de qualquer dispositivo.";
    authElements.submit.textContent = isSignup ? "Criar conta" : "Entrar";
    authElements.toggle.textContent = isSignup ? "Já tenho uma conta" : "Criar uma conta";
    authElements.forgot.hidden = isSignup;
    showAuthMessage("");
}

async function sendPasswordReset() {
    if (!supabaseClient) {
        showAuthMessage("Configure o Supabase antes de recuperar sua senha.");
        return;
    }
    const email = authElements.email.value.trim();
    if (!email) {
        showAuthMessage("Informe seu e-mail para receber o link de recuperação.");
        authElements.email.focus();
        return;
    }
    const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo: authRedirectUrl });
    showAuthMessage(error ? formatAuthError(error) : "Confira seu e-mail para redefinir a senha.", error ? "" : "success");
}

async function resendConfirmation() {
    if (!supabaseClient) {
        showAuthMessage("Configure o Supabase antes de reenviar a confirmação.");
        return;
    }
    const email = authElements.email.value.trim();
    if (!email) {
        showAuthMessage("Informe seu e-mail para reenviar a confirmação.");
        authElements.email.focus();
        return;
    }
    const { error } = await supabaseClient.auth.resend({
        type: "signup",
        email,
        options: { emailRedirectTo: authRedirectUrl }
    });
    showAuthMessage(error ? formatAuthError(error) : "Novo link enviado. Verifique também a pasta de spam.", error ? "" : "success");
}

function formatAuthError(error) {
    const message = `${error?.message || ""} ${error?.code || ""}`.toLowerCase();
    if (message.includes("email not confirmed")) {
        return "Seu e-mail ainda não foi confirmado. Abra a mensagem do Supabase e clique no link antes de entrar.";
    }
    if (message.includes("invalid login credentials")) {
        return "E-mail ou senha incorretos. Confira os dados ou use 'Esqueci minha senha'.";
    }
    if (message.includes("user already registered")) {
        return "Este e-mail já possui uma conta. Volte para Entrar ou use 'Esqueci minha senha'.";
    }
    if (message.includes("rate limit")) {
        return "Muitas tentativas. Aguarde alguns minutos e tente novamente.";
    }
    if (message.includes("redirect") || message.includes("origin")) {
        return "A URL deste site ainda não está autorizada no Supabase. Confira Authentication > URL Configuration.";
    }
    return error?.message || "Não foi possível concluir a autenticação.";
}

async function signInWithGoogle() {
    if (!supabaseClient) {
        showAuthMessage("Configure o Supabase antes de entrar com o Google.");
        authElements.setup.hidden = false;
        return;
    }
    authElements.google.disabled = true;
    const { error } = await supabaseClient.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: authRedirectUrl }
    });
    if (error) {
        authElements.google.disabled = false;
        showAuthMessage(formatAuthError(error));
    }
}

async function logout() {
    if (supabaseClient) await supabaseClient.auth.signOut();
}

function setAuthBusy(isBusy) {
    authElements.submit.disabled = isBusy;
    authElements.submit.textContent = isBusy ? "Aguarde..." : authMode === "login" ? "Entrar" : "Criar conta";
}

function showAuthMessage(message, type = "") {
    authElements.message.textContent = message;
    authElements.message.dataset.type = type;
}

function switchView(view) {
    currentView = view;
    document.querySelectorAll(".app-nav").forEach((item) => item.classList.toggle("active", item.dataset.view === view));
    document.querySelectorAll(".tasks-view, .overview, .quick-add, .tasks-section, .task-filters").forEach((item) => {
        item.hidden = view !== "tasks";
    });
    elements.financeView.hidden = view !== "finance";
    elements.scheduleView.hidden = view !== "schedule";
    if (view === "finance") renderFinance();
    if (view === "schedule") renderSchedule();
    updateProgress();
}

function initializeTheme() {
    const savedTheme = localStorage.getItem("tema") || "light";
    setTheme(savedTheme);
}

function setTheme(theme) {
    const isDark = theme === "dark";
    elements.body.dataset.theme = isDark ? "dark" : "light";
    localStorage.setItem("tema", elements.body.dataset.theme);
    document.querySelector(".theme-icon").textContent = isDark ? "☼" : "◐";
    document.getElementById("themeToggle").setAttribute(
        "aria-label",
        isDark ? "Ativar modo claro" : "Ativar modo escuro"
    );
}

function toggleTheme() {
    setTheme(elements.body.dataset.theme === "dark" ? "light" : "dark");
}

function initializeDate() {
    elements.currentDate.textContent = new Date().toLocaleDateString("pt-BR", {
        weekday: "long",
        day: "numeric",
        month: "long"
    });
}

function render() {
    const visibleTasks = getVisibleTasks();
    elements.taskList.innerHTML = visibleTasks.map(createTaskMarkup).join("");
    elements.emptyState.hidden = visibleTasks.length > 0;

    updateEmptyState(visibleTasks.length);
    updatePageCopy();
    updateCounts();
    updateProgress();
    bindTaskActions();
}

function getVisibleTasks() {
    const today = todayKey();

    if (currentFilter === "today") {
        return tasks.filter((task) => !task.completed && task.dueDate === today);
    }

    if (currentFilter === "upcoming") {
        return tasks.filter((task) => !task.completed && task.dueDate > today);
    }

    if (currentFilter === "completed") {
        return tasks.filter((task) => task.completed);
    }

    return tasks.filter((task) => !task.completed);
}

function createTaskMarkup(task) {
    const tags = task.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");
    const dueLabel = task.dueDate ? formatDueDate(task.dueDate) : "Sem vencimento";
    const priorityLabel = task.priority === "high" ? "Alta" : task.priority === "low" ? "Baixa" : "Normal";
    const isOverdue = !task.completed && task.dueDate && task.dueDate < todayKey();

    return `
        <article class="task-card priority-${task.priority} ${task.completed ? "completed" : ""} ${isOverdue ? "overdue" : ""}" data-task-id="${task.id}">
            <button class="check-button" type="button" data-action="toggle" aria-label="${task.completed ? "Marcar como pendente" : "Concluir tarefa"}">
                ${task.completed ? "✓" : ""}
            </button>
            <div class="task-content">
                <h3 class="task-title">${escapeHtml(task.title)}</h3>
                ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ""}
                <div class="task-meta">
                    <span class="${isOverdue ? "overdue-label" : ""}">${isOverdue ? `Atrasada: ${dueLabel}` : dueLabel}</span>
                    <span class="priority-label">${priorityLabel}</span>
                    ${tags}
                </div>
            </div>
            <div class="task-actions">
                <button class="icon-button" type="button" data-action="edit" aria-label="Editar tarefa">Editar</button>
                <button class="icon-button delete" type="button" data-action="delete" aria-label="Excluir tarefa">Excluir</button>
            </div>
        </article>
    `;
}

function bindTaskActions() {
    elements.taskList.querySelectorAll("[data-action]").forEach((button) => {
        button.addEventListener("click", () => {
            const card = button.closest("[data-task-id]");
            const task = tasks.find((item) => String(item.id) === card.dataset.taskId);
            const action = button.dataset.action;

            if (action === "toggle") toggleTask(task);
            if (action === "edit") openModal(task);
            if (action === "delete") deleteTask(task);
        });
    });
}

function updateCounts() {
    const today = todayKey();
    const openTasks = tasks.filter((task) => !task.completed);

    counts.today.textContent = openTasks.filter((task) => task.dueDate === today).length;
    counts.upcoming.textContent = openTasks.filter((task) => task.dueDate > today).length;
    counts.completed.textContent = tasks.filter((task) => task.completed).length;
    counts.all.textContent = openTasks.length;
    counts.open.textContent = openTasks.length;
    counts.todayTotal.textContent = tasks.filter((task) => task.dueDate === today && !task.completed).length;
    counts.done.textContent = tasks.filter((task) => task.completed).length;
}

function updateProgress() {
    if (currentView === "schedule") {
        const stats = computeScheduleStats();
        const percentage = stats.trackableTotal ? Math.round((stats.trackableDone / stats.trackableTotal) * 100) : 0;
        elements.progressText.textContent = `${percentage}%`;
        elements.progressBar.style.width = `${percentage}%`;
        elements.progressMessage.textContent = stats.trackableTotal
            ? `${stats.trackableDone} de ${stats.trackableTotal} bloco(s) na semana.`
            : "Nenhum bloco no cronograma.";
        return;
    }

    const completed = tasks.filter((task) => task.completed).length;
    const percentage = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

    elements.progressText.textContent = `${percentage}%`;
    elements.progressBar.style.width = `${percentage}%`;
    elements.progressMessage.textContent = tasks.length
        ? `${completed} de ${tasks.length} concluída(s).`
        : "Nenhuma tarefa concluída ainda.";
}

function updatePageCopy() {
    const copy = {
        today: ["Hoje", "O que precisa da sua atenção.", "Tarefas de hoje", "Uma coisa de cada vez."],
        upcoming: ["Próximas", "O que vem depois de hoje.", "Próximas tarefas", "Planeje sem ocupar a cabeça."],
        completed: ["Concluídas", "Um registro do que já foi feito.", "Tarefas concluídas", "Bom trabalho. Todo passo conta."],
        all: ["Todas", "Tudo o que está na sua lista.", "Todas as tarefas", "Uma coisa de cada vez."]
    }[currentFilter];

    elements.pageTitle.textContent = copy[0];
    elements.pageSubtitle.textContent = copy[1];
    elements.listTitle.textContent = copy[2];
    elements.listHint.textContent = copy[3];
}

function updateEmptyState(taskCount) {
    if (taskCount > 0) return;

    const isCompleted = currentFilter === "completed";
    elements.emptyTitle.textContent = isCompleted ? "Nada concluído ainda." : "Nada por aqui.";
    elements.emptyMessage.textContent = isCompleted
        ? "As tarefas que você concluir vão aparecer neste espaço."
        : "Adicione uma tarefa para começar a organizar o seu dia.";
}

function openModal(task = null) {
    lastFocusedElement = document.activeElement;
    editingTaskId = task?.id || null;
    elements.modalTitle.textContent = task ? "Editar tarefa" : "O que precisa ser feito?";
    elements.taskForm.reset();

    if (task) {
        elements.taskTitle.value = task.title;
        elements.taskDescription.value = task.description;
        elements.taskDueDate.value = task.dueDate;
        elements.taskPriority.value = task.priority;
        elements.taskTags.value = task.tags.join(", ");
    } else {
        elements.taskDueDate.value = todayKey();
    }

    elements.taskModal.hidden = false;
    document.body.style.overflow = "hidden";
    elements.taskTitle.focus();
}

function closeModal() {
    elements.taskModal.hidden = true;
    document.body.style.overflow = "";
    editingTaskId = null;
    lastFocusedElement?.focus();
}

function saveTaskFromForm(event) {
    event.preventDefault();
    const formData = new FormData(elements.taskForm);
    const data = {
        title: formData.get("title").trim(),
        description: formData.get("description").trim(),
        dueDate: formData.get("dueDate") || todayKey(),
        priority: formData.get("priority"),
        tags: parseTags(formData.get("tags"))
    };

    if (!data.title) return;

    if (editingTaskId) {
        const task = tasks.find((item) => item.id === editingTaskId);
        Object.assign(task, data);
        showToast("Tarefa atualizada.");
    } else {
        tasks.push({ id: Date.now(), ...data, completed: false, createdAt: new Date().toISOString() });
        showToast("Tarefa adicionada.");
    }

    persistTasks();
    closeModal();
    render();
}

function addQuickTask() {
    const title = elements.quickTaskInput.value.trim();
    if (!title) {
        elements.quickTaskInput.focus();
        return;
    }

    tasks.push({
        id: Date.now(),
        title,
        description: "",
        dueDate: todayKey(),
        priority: "normal",
        tags: [],
        completed: false,
        createdAt: new Date().toISOString()
    });

    elements.quickTaskInput.value = "";
    persistTasks();
    render();
    showToast("Tarefa adicionada.");
}

function toggleTask(task) {
    task.completed = !task.completed;
    persistTasks();
    render();
    showToast(task.completed ? "Tarefa concluída." : "Tarefa reaberta.");
}

function deleteTask(task) {
    if (!confirm(`Excluir “${task.title}”?`)) return;
    tasks = tasks.filter((item) => item.id !== task.id);
    persistTasks();
    render();
    showToast("Tarefa excluída.");
}

function clearCompleted() {
    const completedCount = tasks.filter((task) => task.completed).length;
    if (!completedCount) {
        showToast("Não há tarefas concluídas.");
        return;
    }

    if (!confirm(`Excluir ${completedCount} tarefa(s) concluída(s)?`)) return;
    tasks = tasks.filter((task) => !task.completed);
    persistTasks();
    render();
    showToast("Tarefas concluídas removidas.");
}

function persistTasks() {
    localStorage.setItem(storageKey("tarefas"), JSON.stringify(tasks));
}

function storageKey(name) {
    return activeUserId ? `${name}:${activeUserId}` : name;
}

function parseTags(value) {
    return value.split(",").map((tag) => tag.trim()).filter(Boolean).slice(0, 5);
}

function todayKey() {
    const date = new Date();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
}

function formatDueDate(dateKey) {
    if (dateKey === todayKey()) return "Hoje";
    const [year, month, day] = dateKey.split("-");
    return new Date(year, month - 1, day).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}

function renderFinance() {
    const month = elements.financeMonth.value || currentMonthKey();
    elements.financeMonth.value = month;
    const monthTransactions = transactions.filter((item) => item.date.startsWith(month));
    const income = sumTransactions(monthTransactions, "income");
    const expenses = sumTransactions(monthTransactions, "expense");
    const budget = Number(budgets[month]) || 0;

    elements.financeBalance.textContent = formatMoney(income - expenses);
    elements.financeBalance.classList.toggle("negative-value", income - expenses < 0);
    elements.financeIncome.textContent = formatMoney(income);
    elements.financeExpenses.textContent = formatMoney(expenses);
    elements.financeIncomeCount.textContent = `${monthTransactions.filter((item) => item.type === "income").length} lançamento(s)`;
    elements.financeExpenseCount.textContent = `${monthTransactions.filter((item) => item.type === "expense").length} lançamento(s)`;
    elements.budgetInput.value = budget || "";
    elements.budgetSpent.textContent = formatMoney(expenses);
    elements.budgetLimit.textContent = `de ${formatMoney(budget)}`;
    elements.budgetBar.style.width = budget ? `${Math.min((expenses / budget) * 100, 100)}%` : "0%";
    elements.budgetBar.classList.toggle("over-budget", budget > 0 && expenses > budget);
    elements.budgetMessage.textContent = budget
        ? expenses > budget ? `Você passou ${formatMoney(expenses - budget)} do limite.` : `Restam ${formatMoney(budget - expenses)} para este mês.`
        : "Defina seu orçamento para acompanhar seu limite.";

    renderCategoryChart(monthTransactions);
    renderTransactionList(monthTransactions);
    renderDashboard(month, monthTransactions);
}

function renderDashboard(month, monthTransactions) {
    const monthDate = parseMonthKey(month);
    const monthName = monthDate.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
    elements.dashboardPeriod.textContent = capitalize(monthName);

    const expenses = monthTransactions.filter((item) => item.type === "expense");
    const expenseTotal = sumTransactions(monthTransactions, "expense");
    const daysInMonth = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate();
    const categoryTotals = expenses.reduce((result, item) => {
        result[item.category] = (result[item.category] || 0) + item.amount;
        return result;
    }, {});
    const topCategory = Object.entries(categoryTotals).sort((first, second) => second[1] - first[1])[0];
    const topExpense = expenses.slice().sort((first, second) => second.amount - first.amount)[0];

    elements.dailyAverage.textContent = formatMoney(expenseTotal / daysInMonth);
    elements.dailyAverageNote.textContent = `Em ${daysInMonth} dias do mês`;
    elements.topCategory.textContent = topCategory?.[0] || "Nenhuma";
    elements.topCategoryAmount.textContent = formatMoney(topCategory?.[1] || 0);
    elements.topExpense.textContent = topExpense?.description || "Nenhuma";
    elements.topExpenseAmount.textContent = formatMoney(topExpense?.amount || 0);

    renderTrendChart(month);
    renderMonthComparison(month, expenseTotal);
}

function renderTrendChart(selectedMonth) {
    const months = [];
    const selectedDate = parseMonthKey(selectedMonth);
    for (let offset = 5; offset >= 0; offset -= 1) {
        const date = new Date(selectedDate.getFullYear(), selectedDate.getMonth() - offset, 1);
        const key = monthKey(date);
        months.push({
            key,
            label: date.toLocaleDateString("pt-BR", { month: "short" }).replace(".", ""),
            total: sumTransactions(transactions.filter((item) => item.date.startsWith(key)), "expense")
        });
    }
    const highest = Math.max(...months.map((item) => item.total), 1);
    elements.trendChart.innerHTML = months.map((item) => `<div class="trend-column" title="${item.label}: ${formatMoney(item.total)}"><span class="trend-value">${item.total ? formatMoney(item.total) : ""}</span><div class="trend-bar ${item.key === selectedMonth ? "selected" : ""}"><span style="height: ${item.total ? Math.max((item.total / highest) * 100, 5) : 3}%"></span></div></div>`).join("");
    elements.trendLabels.innerHTML = months.map((item) => `<span>${item.label}</span>`).join("");
}

function renderMonthComparison(month, currentTotal) {
    const selectedDate = parseMonthKey(month);
    const previousMonth = monthKey(new Date(selectedDate.getFullYear(), selectedDate.getMonth() - 1, 1));
    const previousTotal = sumTransactions(transactions.filter((item) => item.date.startsWith(previousMonth)), "expense");
    const variation = previousTotal ? ((currentTotal - previousTotal) / previousTotal) * 100 : 0;
    const roundedVariation = Math.round(Math.abs(variation));
    const hasComparison = previousTotal > 0 || currentTotal > 0;

    elements.comparisonLabel.textContent = previousTotal ? `Em relação a ${formatMonthLabel(previousMonth)}.` : "Ainda não há despesas no mês anterior.";
    elements.comparisonValue.textContent = previousTotal ? `${variation > 0 ? "+" : "-"}${roundedVariation}%` : "Novo";
    elements.comparisonValue.classList.toggle("comparison-up", variation > 0);
    elements.comparisonValue.classList.toggle("comparison-down", variation < 0);
    elements.comparisonDirection.textContent = previousTotal ? variation > 0 ? "Você gastou mais" : variation < 0 ? "Você gastou menos" : "Mesmo valor" : "Sem comparação disponível";
    elements.comparisonBar.style.width = `${hasComparison ? Math.min(previousTotal ? (currentTotal / Math.max(currentTotal, previousTotal)) * 100 : 100, 100) : 0}%`;
    elements.comparisonBar.classList.toggle("comparison-warning", variation > 0);
    elements.currentMonthSpent.textContent = `Este mês: ${formatMoney(currentTotal)}`;
    elements.previousMonthSpent.textContent = `Anterior: ${formatMoney(previousTotal)}`;
}

function renderTransactionList(monthTransactions) {
    const selectedType = elements.transactionTypeFilter.value;
    const visibleTransactions = monthTransactions
        .filter((item) => selectedType === "all" || item.type === selectedType)
        .sort((first, second) => second.date.localeCompare(first.date));

    elements.transactionList.innerHTML = visibleTransactions.map(createTransactionMarkup).join("");
    elements.financeEmptyState.hidden = visibleTransactions.length > 0;
    elements.transactionList.querySelectorAll("[data-action=delete]").forEach((button) => {
        button.addEventListener("click", () => deleteTransaction(button.closest("[data-transaction-id]").dataset.transactionId));
    });
}

function createTransactionMarkup(transaction) {
    const sign = transaction.type === "income" ? "+" : "-";
    return `<article class="transaction-row" data-transaction-id="${transaction.id}">
        <span class="transaction-symbol ${transaction.type}">${transaction.type === "income" ? "↑" : "↓"}</span>
        <div class="transaction-details"><strong>${escapeHtml(transaction.description)}</strong><small>${formatDate(transaction.date)} · ${escapeHtml(transaction.category)}${transaction.payment ? ` · ${escapeHtml(transaction.payment)}` : ""}</small></div>
        <strong class="transaction-amount ${transaction.type}">${sign} ${formatMoney(transaction.amount)}</strong>
        <button class="icon-button delete" type="button" data-action="delete" aria-label="Excluir lançamento">×</button>
    </article>`;
}

function renderCategoryChart(monthTransactions) {
    const categories = monthTransactions.filter((item) => item.type === "expense").reduce((result, item) => {
        result[item.category] = (result[item.category] || 0) + item.amount;
        return result;
    }, {});
    const sorted = Object.entries(categories).sort((first, second) => second[1] - first[1]);
    const largest = sorted[0]?.[1] || 1;
    elements.categoryChart.innerHTML = sorted.length ? sorted.slice(0, 6).map(([category, amount]) => `<div class="category-row"><div><span>${escapeHtml(category)}</span><strong>${formatMoney(amount)}</strong></div><div class="category-track"><span style="width: ${Math.max((amount / largest) * 100, 4)}%"></span></div></div>`).join("") : `<p class="finance-muted">Nenhuma despesa registrada.</p>`;
}

function openFinanceModal() {
    lastFocusedElement = document.activeElement;
    elements.financeForm.reset();
    document.getElementById("financeDate").value = todayKey();
    elements.financeModal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("financeDescription").focus();
}

function closeFinanceModal() {
    elements.financeModal.hidden = true;
    document.body.style.overflow = "";
    lastFocusedElement?.focus();
}

function saveTransaction(event) {
    event.preventDefault();
    const formData = new FormData(elements.financeForm);
    const transaction = {
        id: Date.now(),
        description: formData.get("description").trim(),
        amount: Number(formData.get("amount")),
        type: formData.get("type"),
        date: formData.get("date"),
        category: formData.get("category"),
        payment: formData.get("payment").trim()
    };
    if (!transaction.description || !transaction.amount || transaction.amount < 0) return;
    transactions.push(transaction);
    localStorage.setItem(storageKey("financas-pessoais"), JSON.stringify(transactions));
    closeFinanceModal();
    renderFinance();
    showToast("Lançamento salvo.");
}

function deleteTransaction(id) {
    const transaction = transactions.find((item) => String(item.id) === String(id));
    if (!transaction || !confirm(`Excluir “${transaction.description}”?`)) return;
    transactions = transactions.filter((item) => String(item.id) !== String(id));
    localStorage.setItem(storageKey("financas-pessoais"), JSON.stringify(transactions));
    renderFinance();
    showToast("Lançamento excluído.");
}

function saveBudget() {
    const month = elements.financeMonth.value || currentMonthKey();
    const value = Number(elements.budgetInput.value);
    if (!value || value < 0) {
        delete budgets[month];
    } else {
        budgets[month] = value;
    }
    localStorage.setItem(storageKey("orcamentos-pessoais"), JSON.stringify(budgets));
    renderFinance();
    showToast("Orçamento atualizado.");
}

function exportFinance() {
    const month = elements.financeMonth.value || currentMonthKey();
    const rows = transactions.filter((item) => item.date.startsWith(month));
    const csv = [["Data", "Descrição", "Tipo", "Categoria", "Forma de pagamento", "Valor"], ...rows.map((item) => [item.date, item.description, item.type === "income" ? "Entrada" : "Despesa", item.category, item.payment, item.amount.toFixed(2)])]
        .map((row) => row.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(";"))
        .join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }));
    link.download = `financas-${month}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
}

function sumTransactions(items, type) {
    return items.filter((item) => item.type === type).reduce((total, item) => total + item.amount, 0);
}

function currentMonthKey() {
    return todayKey().slice(0, 7);
}

function monthKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function parseMonthKey(value) {
    const [year, month] = value.split("-").map(Number);
    return new Date(year, month - 1, 1);
}

function formatMonthLabel(value) {
    return capitalize(parseMonthKey(value).toLocaleDateString("pt-BR", { month: "long" }));
}

function capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
}

function formatMoney(value) {
    return Number(value).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function formatDate(dateKey) {
    const [year, month, day] = dateKey.split("-");
    return new Date(year, month - 1, day).toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}

function showToast(message) {
    elements.notification.textContent = message;
    elements.notification.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => elements.notification.classList.remove("show"), 2400);
}

function escapeHtml(value) {
    const container = document.createElement("div");
    container.textContent = value;
    return container.innerHTML;
}

/* =========================================================
   Cronograma Semanal
   ========================================================= */
function getCurrentWeekdayId() {
    const jsDay = new Date().getDay();
    return (SCHEDULE_DAYS.find((item) => item.jsDay === jsDay) || SCHEDULE_DAYS[0]).id;
}

function createDefaultSchedulePlans(posNames = DEFAULT_POS_NAMES) {
    const names = { ...DEFAULT_POS_NAMES, ...posNames };
    return {
        home: {
            seg: [
                { id: "seg-1", start: "06:00", end: "06:30", cat: "meditacao", title: "Meditação Espiritual", desc: "Silêncio, oração/respiração e intenção para a semana" },
                { id: "seg-2", start: "06:30", end: "07:30", cat: "rotina", title: "Café da manhã & Preparo", desc: "Hidratação, café e preparo antes do expediente" },
                { id: "seg-3", start: "07:30", end: "18:00", cat: "trabalho", title: "Trabalho", desc: "Expediente principal (com pausa de almoço)" },
                { id: "seg-4", start: "18:00", end: "19:10", cat: "academia", title: "Academia — Treino A", desc: "Corte imediato do trabalho para zerar o estresse" },
                { id: "seg-5", start: "19:10", end: "19:50", cat: "rotina", title: "Banho & Jantar", desc: "Refeição pós-treino leve antes de estudar" },
                { id: "seg-6", start: "19:50", end: "21:05", cat: "pos1", title: names.pos1, desc: "Aulas gravadas + anotações dos pontos-chave" },
                { id: "seg-7", start: "21:05", end: "22:45", cat: "cs2", title: "CS2 — Sessão Noturna", desc: "Aquecimento + 1 a 2 partidas (última fila até 22:05)" },
                { id: "seg-8", start: "22:45", end: "23:00", cat: "rotina", title: "Desacelerar & Dormir", desc: "Desligar telas às 23:00 (7h de sono até 06:00)" }
            ],
            ter: [
                { id: "ter-1", start: "06:00", end: "06:30", cat: "meditacao", title: "Meditação Espiritual", desc: "Presença e clareza mental antes do trabalho" },
                { id: "ter-2", start: "06:30", end: "07:30", cat: "rotina", title: "Café da manhã & Preparo", desc: "Rotina matinal sem pressa" },
                { id: "ter-3", start: "07:30", end: "18:00", cat: "trabalho", title: "Trabalho", desc: "Expediente principal (com pausa de almoço)" },
                { id: "ter-4", start: "18:00", end: "19:10", cat: "academia", title: "Academia — Treino B", desc: "2º treino da semana" },
                { id: "ter-5", start: "19:10", end: "19:50", cat: "rotina", title: "Banho & Jantar", desc: "Recuperação pós-treino" },
                { id: "ter-6", start: "19:50", end: "21:05", cat: "pos2", title: names.pos2, desc: "Aulas gravadas + anotações rápidas" },
                { id: "ter-7", start: "21:05", end: "22:45", cat: "cs2", title: "CS2 — Sessão Noturna", desc: "Aquecimento + 1 a 2 partidas competitivas/Premier" },
                { id: "ter-8", start: "22:45", end: "23:00", cat: "rotina", title: "Desacelerar & Dormir", desc: "Dormir às 23:00" }
            ],
            qua: [
                { id: "qua-1", start: "06:00", end: "06:30", cat: "meditacao", title: "Meditação Espiritual", desc: "Recarga espiritual no meio da semana" },
                { id: "qua-2", start: "06:30", end: "07:30", cat: "rotina", title: "Café da manhã & Preparo", desc: "Início de dia tranquilo" },
                { id: "qua-3", start: "07:30", end: "18:00", cat: "trabalho", title: "Trabalho", desc: "Expediente principal (com pausa de almoço)" },
                { id: "qua-4", start: "18:00", end: "18:45", cat: "rotina", title: "Descanso, Banho & Jantar", desc: "Dia off da academia para recuperação muscular" },
                { id: "qua-5", start: "18:45", end: "20:30", cat: "pos3", title: names.pos3, desc: "Bloco principal da 3ª pós: aulas gravadas + anotações" },
                { id: "qua-6", start: "20:30", end: "22:45", cat: "cs2", title: "CS2 — Sessão Estendida", desc: "Maior janela útil da semana: 2 a 3 partidas completas" },
                { id: "qua-7", start: "22:45", end: "23:00", cat: "rotina", title: "Desacelerar & Dormir", desc: "Dormir às 23:00" }
            ],
            qui: [
                { id: "qui-1", start: "06:00", end: "06:30", cat: "meditacao", title: "Meditação Espiritual", desc: "Manutenção do foco na reta final dos dias cheios" },
                { id: "qui-2", start: "06:30", end: "07:30", cat: "rotina", title: "Café da manhã & Preparo", desc: "Último dia de expediente longo" },
                { id: "qui-3", start: "07:30", end: "18:00", cat: "trabalho", title: "Trabalho", desc: "Expediente principal (com pausa de almoço)" },
                { id: "qui-4", start: "18:00", end: "19:10", cat: "academia", title: "Academia — Treino C", desc: "3º treino após descanso de quarta" },
                { id: "qui-5", start: "19:10", end: "19:50", cat: "rotina", title: "Banho & Jantar", desc: "Pós-treino e pausa rápida" },
                { id: "qui-6", start: "19:50", end: "21:05", cat: "pos3", title: names.pos3, desc: "Bloco prático: exercícios, código e revisão de Quarta" },
                { id: "qui-7", start: "21:05", end: "22:45", cat: "cs2", title: "CS2 — Sessão Noturna", desc: "1 a 2 partidas competitivas" },
                { id: "qui-8", start: "22:45", end: "23:00", cat: "rotina", title: "Desacelerar & Dormir", desc: "Dormir às 23:00 — amanhã o trabalho termina às 12h" }
            ],
            sex: [
                { id: "sex-1", start: "06:00", end: "06:30", cat: "meditacao", title: "Meditação Espiritual", desc: "Gratidão pela semana concluída" },
                { id: "sex-2", start: "06:30", end: "07:30", cat: "rotina", title: "Café da manhã & Preparo", desc: "Preparo para o meio expediente" },
                { id: "sex-3", start: "07:30", end: "12:00", cat: "trabalho", title: "Trabalho (Meio Período)", desc: "Expediente encerra ao meio-dia" },
                { id: "sex-4", start: "12:00", end: "13:30", cat: "rotina", title: "Almoço & Descanso", desc: "Almoço tranquilo + breve pausa pós-trabalho" },
                { id: "sex-5", start: "13:30", end: "15:15", cat: "pos1", title: names.pos1, desc: "Bloco prático: código, projetos e atividades de PHP/Java" },
                { id: "sex-6", start: "15:15", end: "15:45", cat: "rotina", title: "Café / Pré-treino", desc: "Transição para o treino" },
                { id: "sex-7", start: "15:45", end: "17:00", cat: "academia", title: "Academia — Treino D", desc: "4º treino sem pressa e academia mais vazia" },
                { id: "sex-8", start: "17:00", end: "18:00", cat: "rotina", title: "Banho & Jantar", desc: "Abertura oficial do fim de semana" },
                { id: "sex-9", start: "18:00", end: "22:00", cat: "cs2", title: "CS2 — Sexta à Noite", desc: "4h livres para grindar Premier ou jogar com squad" },
                { id: "sex-10", start: "22:00", end: "23:30", cat: "lazer", title: "Lazer Livre / Social", desc: "Flexível para sair, descansar ou estender no CS2" }
            ],
            sab: [
                { id: "sab-1", start: "08:00", end: "08:35", cat: "meditacao", title: "Meditação Espiritual", desc: "Sessão matinal mais calma e profunda" },
                { id: "sab-2", start: "08:35", end: "09:30", cat: "rotina", title: "Café da Manhã Reforçado", desc: "Manhã tranquila" },
                { id: "sab-3", start: "09:30", end: "11:15", cat: "pos2", title: names.pos2, desc: "Bloco prático: projetos práticos e revisões de Full Stack" },
                { id: "sab-4", start: "11:15", end: "12:30", cat: "academia", title: "Academia — Treino E", desc: "5º treino: meta semanal de estudos e treino batida" },
                { id: "sab-5", start: "12:30", end: "14:00", cat: "rotina", title: "Banho & Almoço de Sábado", desc: "Descanso merecido" },
                { id: "sab-6", start: "14:00", end: "17:30", cat: "cs2", title: "CS2 — Tarde Gamer", desc: "3h30 livres sem pendências" },
                { id: "sab-7", start: "17:30", end: "23:30", cat: "lazer", title: "Fim de Tarde & Noite Livres", desc: "Vida social, família, descanso ou mais CS2" }
            ],
            dom: [
                { id: "dom-1", start: "08:30", end: "09:05", cat: "meditacao", title: "Meditação Espiritual", desc: "Conexão espiritual, silêncio e renovação" },
                { id: "dom-2", start: "09:05", end: "12:30", cat: "lazer", title: "Manhã Livre / Família", desc: "Descanso ativo, leitura ou família" },
                { id: "dom-3", start: "12:30", end: "14:00", cat: "rotina", title: "Almoço de Domingo", desc: "Almoço calmo e descanso" },
                { id: "dom-4", start: "14:00", end: "18:00", cat: "cs2", title: "CS2 — Sessão de Domingo", desc: "4h livres para treino de mira e partidas" },
                { id: "dom-5", start: "18:00", end: "20:00", cat: "rotina", title: "Jantar & Preparo da Semana", desc: "Organizar roupas, marmitas e mochila" },
                { id: "dom-6", start: "20:00", end: "20:30", cat: "posplan", title: "Planejamento das 3 Pós", desc: "Checar prazos de provas/entregas e aulas da semana" },
                { id: "dom-7", start: "20:30", end: "22:45", cat: "lazer", title: "Descanso Leve & Sono Cedo", desc: "Relaxar para começar segunda descansado" }
            ]
        },
        presencial: {
            seg: [
                { id: "p-seg-1", start: "05:35", end: "06:05", cat: "meditacao", title: "Meditação Espiritual", desc: "Acordar em silêncio antes do trânsito e do celular" },
                { id: "p-seg-2", start: "06:05", end: "06:55", cat: "rotina", title: "Café, Banho & Mochila", desc: "Levar roupa da academia para ir direto às 18h" },
                { id: "p-seg-3", start: "06:55", end: "07:30", cat: "rotina", title: "Deslocamento (Ida)", desc: "Trajeto até o trabalho" },
                { id: "p-seg-4", start: "07:30", end: "18:00", cat: "trabalho", title: "Trabalho Presencial", desc: "Expediente principal (com pausa de almoço)" },
                { id: "p-seg-5", start: "18:00", end: "18:30", cat: "rotina", title: "Deslocamento → Academia", desc: "Ir direto evita perder o embalo em casa" },
                { id: "p-seg-6", start: "18:30", end: "19:30", cat: "academia", title: "Academia — Treino A", desc: "Treino objetivo e intenso de 60 min" },
                { id: "p-seg-7", start: "19:30", end: "20:05", cat: "rotina", title: "Banho & Jantar", desc: "Refeição prática pós-treino" },
                { id: "p-seg-8", start: "20:05", end: "21:15", cat: "pos1", title: names.pos1, desc: "Aulas gravadas + anotações" },
                { id: "p-seg-9", start: "21:15", end: "22:35", cat: "cs2", title: "CS2 — Sessão Noturna", desc: "Aquecimento + 1 a 2 partidas (última fila até 21:55)" },
                { id: "p-seg-10", start: "22:35", end: "22:50", cat: "rotina", title: "Desacelerar & Dormir", desc: "Dormir às 22:50 (~6h45 de sono)" }
            ],
            ter: [
                { id: "p-ter-1", start: "05:35", end: "06:05", cat: "meditacao", title: "Meditação Espiritual", desc: "Paz e centramento antes de sair" },
                { id: "p-ter-2", start: "06:05", end: "06:55", cat: "rotina", title: "Café & Preparo", desc: "Separar bolsa da academia" },
                { id: "p-ter-3", start: "06:55", end: "07:30", cat: "rotina", title: "Deslocamento (Ida)", desc: "Trajeto até o trabalho" },
                { id: "p-ter-4", start: "07:30", end: "18:00", cat: "trabalho", title: "Trabalho Presencial", desc: "Expediente principal (com almoço)" },
                { id: "p-ter-5", start: "18:00", end: "18:30", cat: "rotina", title: "Deslocamento → Academia", desc: "Ida direta ao treino" },
                { id: "p-ter-6", start: "18:30", end: "19:30", cat: "academia", title: "Academia — Treino B", desc: "2º treino focado de 60 min" },
                { id: "p-ter-7", start: "19:30", end: "20:05", cat: "rotina", title: "Banho & Jantar", desc: "Pós-treino rápido" },
                { id: "p-ter-8", start: "20:05", end: "21:15", cat: "pos2", title: names.pos2, desc: "Aulas gravadas + anotações" },
                { id: "p-ter-9", start: "21:15", end: "22:35", cat: "cs2", title: "CS2 — Sessão Noturna", desc: "1 a 2 partidas competitivas" },
                { id: "p-ter-10", start: "22:35", end: "22:50", cat: "rotina", title: "Desacelerar & Dormir", desc: "Dormir às 22:50" }
            ],
            qua: [
                { id: "p-qua-1", start: "05:35", end: "06:05", cat: "meditacao", title: "Meditação Espiritual", desc: "Recarga espiritual no meio da semana" },
                { id: "p-qua-2", start: "06:05", end: "06:55", cat: "rotina", title: "Café & Preparo", desc: "Rotina matinal" },
                { id: "p-qua-3", start: "06:55", end: "07:30", cat: "rotina", title: "Deslocamento (Ida)", desc: "Trajeto até o trabalho" },
                { id: "p-qua-4", start: "07:30", end: "18:00", cat: "trabalho", title: "Trabalho Presencial", desc: "Expediente principal (com almoço)" },
                { id: "p-qua-5", start: "18:00", end: "18:30", cat: "rotina", title: "Deslocamento (Volta)", desc: "Retorno direto para casa (dia off de treino)" },
                { id: "p-qua-6", start: "18:30", end: "19:10", cat: "rotina", title: "Banho & Jantar Cedo", desc: "Recuperação muscular no meio da semana" },
                { id: "p-qua-7", start: "19:10", end: "21:00", cat: "pos3", title: names.pos3, desc: "Bloco principal da 3ª pós: aulas + anotações" },
                { id: "p-qua-8", start: "21:00", end: "22:35", cat: "cs2", title: "CS2 — Sessão Estendida", desc: "2 partidas tranquilas no meio da semana" },
                { id: "p-qua-9", start: "22:35", end: "22:50", cat: "rotina", title: "Desacelerar & Dormir", desc: "Dormir às 22:50" }
            ],
            qui: [
                { id: "p-qui-1", start: "05:35", end: "06:05", cat: "meditacao", title: "Meditação Espiritual", desc: "Foco na reta final dos dias longos" },
                { id: "p-qui-2", start: "06:05", end: "06:55", cat: "rotina", title: "Café & Preparo", desc: "Bolsa de treino pronta" },
                { id: "p-qui-3", start: "06:55", end: "07:30", cat: "rotina", title: "Deslocamento (Ida)", desc: "Trajeto até o trabalho" },
                { id: "p-qui-4", start: "07:30", end: "18:00", cat: "trabalho", title: "Trabalho Presencial", desc: "Último dia cheio da semana" },
                { id: "p-qui-5", start: "18:00", end: "18:30", cat: "rotina", title: "Deslocamento → Academia", desc: "Ir direto do trabalho" },
                { id: "p-qui-6", start: "18:30", end: "19:30", cat: "academia", title: "Academia — Treino C", desc: "3º treino focado de 60 min" },
                { id: "p-qui-7", start: "19:30", end: "20:05", cat: "rotina", title: "Banho & Jantar", desc: "Recuperação rápida" },
                { id: "p-qui-8", start: "20:05", end: "21:15", cat: "pos3", title: names.pos3, desc: "Bloco prático: exercícios e revisão de Quarta" },
                { id: "p-qui-9", start: "21:15", end: "22:35", cat: "cs2", title: "CS2 — Sessão Noturna", desc: "1 a 2 partidas competitivas" },
                { id: "p-qui-10", start: "22:35", end: "22:50", cat: "rotina", title: "Desacelerar & Dormir", desc: "Dormir às 22:50 — sexta termina às 12h" }
            ],
            sex: [
                { id: "p-sex-1", start: "05:35", end: "06:05", cat: "meditacao", title: "Meditação Espiritual", desc: "Gratidão pela semana" },
                { id: "p-sex-2", start: "06:05", end: "06:55", cat: "rotina", title: "Café & Preparo", desc: "Última ida presencial da semana" },
                { id: "p-sex-3", start: "06:55", end: "07:30", cat: "rotina", title: "Deslocamento (Ida)", desc: "Trajeto até o trabalho" },
                { id: "p-sex-4", start: "07:30", end: "12:00", cat: "trabalho", title: "Trabalho (Meio Período)", desc: "Saída ao meio-dia" },
                { id: "p-sex-5", start: "12:00", end: "12:30", cat: "rotina", title: "Deslocamento (Volta)", desc: "Retorno para casa" },
                { id: "p-sex-6", start: "12:30", end: "13:45", cat: "rotina", title: "Almoço & Descanso", desc: "Almoço tranquilo + breve pausa" },
                { id: "p-sex-7", start: "13:45", end: "15:35", cat: "pos1", title: names.pos1, desc: "Bloco prático: código, projetos e atividades em PHP/Java" },
                { id: "p-sex-8", start: "15:35", end: "16:00", cat: "rotina", title: "Café / Pré-treino", desc: "Transição para o treino" },
                { id: "p-sex-9", start: "16:00", end: "17:15", cat: "academia", title: "Academia — Treino D", desc: "4º treino sem pressa" },
                { id: "p-sex-10", start: "17:15", end: "18:15", cat: "rotina", title: "Banho & Jantar", desc: "Início oficial do fim de semana" },
                { id: "p-sex-11", start: "18:15", end: "22:15", cat: "cs2", title: "CS2 — Sexta à Noite", desc: "4h livres para jogar sem culpa" },
                { id: "p-sex-12", start: "22:15", end: "23:30", cat: "lazer", title: "Lazer Livre / Social", desc: "Noite flexível" }
            ],
            sab: [
                { id: "p-sab-1", start: "08:00", end: "08:35", cat: "meditacao", title: "Meditação Espiritual", desc: "Manhã calma e profunda" },
                { id: "p-sab-2", start: "08:35", end: "09:30", cat: "rotina", title: "Café da Manhã Reforçado", desc: "Sem pressa" },
                { id: "p-sab-3", start: "09:30", end: "11:20", cat: "pos2", title: names.pos2, desc: "Bloco prático: projetos e revisão de Full Stack" },
                { id: "p-sab-4", start: "11:20", end: "12:35", cat: "academia", title: "Academia — Treino E", desc: "5º treino da semana concluído" },
                { id: "p-sab-5", start: "12:35", end: "14:00", cat: "rotina", title: "Banho & Almoço de Sábado", desc: "Descanso" },
                { id: "p-sab-6", start: "14:00", end: "17:30", cat: "cs2", title: "CS2 — Tarde Gamer", desc: "3h30 livres de partidas" },
                { id: "p-sab-7", start: "17:30", end: "23:30", cat: "lazer", title: "Fim de Tarde & Noite Livres", desc: "Lazer, amigos, família ou mais CS2" }
            ],
            dom: [
                { id: "p-dom-1", start: "08:30", end: "09:05", cat: "meditacao", title: "Meditação Espiritual", desc: "Conexão espiritual, silêncio e renovação" },
                { id: "p-dom-2", start: "09:05", end: "12:30", cat: "lazer", title: "Manhã Livre / Família", desc: "Descanso ativo, leitura ou família" },
                { id: "p-dom-3", start: "12:30", end: "14:00", cat: "rotina", title: "Almoço de Domingo", desc: "Almoço calmo e descanso" },
                { id: "p-dom-4", start: "14:00", end: "18:00", cat: "cs2", title: "CS2 — Sessão de Domingo", desc: "4h livres para treino de mira e partidas" },
                { id: "p-dom-5", start: "18:00", end: "20:00", cat: "rotina", title: "Jantar & Preparo da Semana", desc: "Organizar roupas, marmitas e mochila" },
                { id: "p-dom-6", start: "20:00", end: "20:30", cat: "posplan", title: "Planejamento das 3 Pós", desc: "Checar prazos de provas/entregas e aulas da semana" },
                { id: "p-dom-7", start: "20:30", end: "22:45", cat: "lazer", title: "Descanso Leve & Sono Cedo", desc: "Relaxar para começar segunda descansado" }
            ]
        }
    };
}

function loadScheduleState() {
    const fallback = {
        mode: "home",
        layout: "week",
        filter: "all",
        selectedDay: getCurrentWeekdayId(),
        posNames: { ...DEFAULT_POS_NAMES },
        plans: createDefaultSchedulePlans(DEFAULT_POS_NAMES),
        checked: {}
    };
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey("cronograma-semanal")));
        if (!saved || typeof saved !== "object") return fallback;
        const posNames = { ...DEFAULT_POS_NAMES, ...(saved.posNames || {}) };
        const defaultPlans = createDefaultSchedulePlans(posNames);
        return {
            mode: saved.mode === "presencial" ? "presencial" : "home",
            layout: saved.layout === "day" ? "day" : "week",
            filter: saved.filter || "all",
            selectedDay: SCHEDULE_DAYS.some((d) => d.id === saved.selectedDay) ? saved.selectedDay : getCurrentWeekdayId(),
            posNames,
            plans: {
                home: saved.plans?.home || defaultPlans.home,
                presencial: saved.plans?.presencial || defaultPlans.presencial
            },
            checked: saved.checked && typeof saved.checked === "object" ? saved.checked : {}
        };
    } catch {
        return fallback;
    }
}

function persistScheduleState() {
    localStorage.setItem(storageKey("cronograma-semanal"), JSON.stringify(scheduleState));
}

function calcDurationMinutes(start, end) {
    if (!start || !end) return 0;
    const [sh, sm] = start.split(":").map(Number);
    const [eh, em] = end.split(":").map(Number);
    if (Number.isNaN(sh) || Number.isNaN(eh)) return 0;
    let diff = (eh * 60 + em) - (sh * 60 + sm);
    if (diff < 0) diff += 24 * 60;
    return diff;
}

function formatDurationHours(minutes) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (h === 0) return `${m}min`;
    if (m === 0) return `${h}h00`;
    return `${h}h${String(m).padStart(2, "0")}`;
}

function getActivePlan() {
    return scheduleState.plans[scheduleState.mode];
}

function setScheduleMode(mode) {
    scheduleState.mode = mode === "presencial" ? "presencial" : "home";
    persistScheduleState();
    renderSchedule();
    showToast(scheduleState.mode === "home" ? "Modo Home Office ativado." : "Modo Presencial (+30m) ativado.");
}

function setScheduleLayout(layout) {
    scheduleState.layout = layout === "day" ? "day" : "week";
    persistScheduleState();
    renderSchedule();
}

function setScheduleFilter(filterId) {
    scheduleState.filter = filterId;
    persistScheduleState();
    renderSchedule();
}

function selectScheduleDay(dayId) {
    scheduleState.selectedDay = dayId;
    persistScheduleState();
    renderSchedule();
}

function toggleScheduleBlock(blockId) {
    const key = `${scheduleState.mode}:${blockId}`;
    if (scheduleState.checked[key]) {
        delete scheduleState.checked[key];
    } else {
        scheduleState.checked[key] = true;
    }
    persistScheduleState();
    renderSchedule();
}

function resetScheduleChecks() {
    const prefix = `${scheduleState.mode}:`;
    const count = Object.keys(scheduleState.checked).filter((key) => key.startsWith(prefix)).length;
    if (!count) {
        showToast("Nenhum bloco marcado nesta semana.");
        return;
    }
    if (!confirm("Desmarcar todos os blocos concluídos da semana?")) return;
    Object.keys(scheduleState.checked).forEach((key) => {
        if (key.startsWith(prefix)) delete scheduleState.checked[key];
    });
    persistScheduleState();
    renderSchedule();
    showToast("Checklist semanal zerado.");
}

function restoreDefaultSchedule() {
    if (!confirm("Restaurar o cronograma padrão para o modo atual? As edições personalizadas serão substituídas.")) return;
    const defaults = createDefaultSchedulePlans(scheduleState.posNames);
    scheduleState.plans[scheduleState.mode] = defaults[scheduleState.mode];
    const prefix = `${scheduleState.mode}:`;
    Object.keys(scheduleState.checked).forEach((key) => {
        if (key.startsWith(prefix)) delete scheduleState.checked[key];
    });
    persistScheduleState();
    renderSchedule();
    showToast("Cronograma padrão restaurado.");
}

function startRenamePos(posKey) {
    editingPosKey = posKey;
    renderSchedulePosGrid();
    const input = document.getElementById(`posRenameInput-${posKey}`);
    if (input) {
        input.focus();
        input.select();
    }
}

function commitRenamePos(posKey) {
    const input = document.getElementById(`posRenameInput-${posKey}`);
    if (input) {
        const nextName = input.value.trim();
        const prevName = scheduleState.posNames[posKey];
        if (nextName && nextName !== prevName) {
            scheduleState.posNames[posKey] = nextName;
            ["home", "presencial"].forEach((mode) => {
                SCHEDULE_DAYS.forEach((day) => {
                    (scheduleState.plans[mode][day.id] || []).forEach((block) => {
                        if (block.cat === posKey && block.title === prevName) {
                            block.title = nextName;
                        }
                    });
                });
            });
            persistScheduleState();
            showToast("Nome da pós atualizado.");
        }
    }
    editingPosKey = null;
    renderSchedule();
}

function updateCategoryOptionLabels() {
    if (!elements.scheduleCategory) return;
    ["pos1", "pos2", "pos3"].forEach((key) => {
        const opt = elements.scheduleCategory.querySelector(`option[value="${key}"]`);
        if (opt) opt.textContent = scheduleState.posNames[key];
    });
}

function openScheduleModal(dayId = null, blockId = null) {
    lastFocusedElement = document.activeElement;
    updateCategoryOptionLabels();
    elements.scheduleForm.reset();

    if (dayId && blockId) {
        const block = (getActivePlan()[dayId] || []).find((item) => item.id === blockId);
        if (!block) return;
        editingScheduleRef = { dayId, blockId };
        elements.scheduleModalTitle.textContent = "Editar bloco";
        elements.scheduleDay.value = dayId;
        elements.scheduleCategory.value = block.cat;
        elements.scheduleStart.value = block.start;
        elements.scheduleEnd.value = block.end;
        elements.scheduleTitle.value = block.title;
        elements.scheduleDesc.value = block.desc || "";
    } else {
        editingScheduleRef = null;
        elements.scheduleModalTitle.textContent = "Novo bloco";
        elements.scheduleDay.value = dayId || scheduleState.selectedDay || getCurrentWeekdayId();
        elements.scheduleCategory.value = "pos1";
        elements.scheduleStart.value = "19:30";
        elements.scheduleEnd.value = "20:45";
    }

    elements.scheduleModal.hidden = false;
    document.body.style.overflow = "hidden";
    elements.scheduleTitle.focus();
}

function closeScheduleModal() {
    elements.scheduleModal.hidden = true;
    document.body.style.overflow = "";
    editingScheduleRef = null;
    lastFocusedElement?.focus();
}

function saveScheduleBlock(event) {
    event.preventDefault();
    const formData = new FormData(elements.scheduleForm);
    const targetDay = formData.get("day");
    const cat = formData.get("category");
    const start = formData.get("start");
    const end = formData.get("end");
    const title = String(formData.get("title") || "").trim();
    const desc = String(formData.get("desc") || "").trim();

    if (!title || !start || !end) return;
    const plan = getActivePlan();
    if (!plan[targetDay]) plan[targetDay] = [];

    if (editingScheduleRef) {
        const { dayId: oldDay, blockId } = editingScheduleRef;
        const oldList = plan[oldDay] || [];
        const existingIndex = oldList.findIndex((item) => item.id === blockId);
        if (existingIndex >= 0) {
            const updated = { id: blockId, start, end, cat, title, desc };
            if (oldDay === targetDay) {
                oldList[existingIndex] = updated;
            } else {
                oldList.splice(existingIndex, 1);
                plan[targetDay].push(updated);
            }
        }
        showToast("Bloco atualizado.");
    } else {
        plan[targetDay].push({
            id: `${targetDay}-${Date.now()}`,
            start,
            end,
            cat,
            title,
            desc
        });
        showToast("Bloco adicionado ao cronograma.");
    }

    plan[targetDay].sort((first, second) => first.start.localeCompare(second.start));
    persistScheduleState();
    closeScheduleModal();
    renderSchedule();
}

function deleteScheduleBlock(dayId, blockId) {
    const plan = getActivePlan();
    const list = plan[dayId] || [];
    const block = list.find((item) => item.id === blockId);
    if (!block || !confirm(`Excluir “${block.title}” (${block.start}–${block.end})?`)) return;
    plan[dayId] = list.filter((item) => item.id !== blockId);
    delete scheduleState.checked[`${scheduleState.mode}:${blockId}`];
    persistScheduleState();
    renderSchedule();
    showToast("Bloco removido.");
}

function syncTodayScheduleToTasks() {
    const todayId = getCurrentWeekdayId();
    const todayInfo = SCHEDULE_DAYS.find((day) => day.id === todayId);
    const todayBlocks = (getActivePlan()[todayId] || []).filter((block) => {
        const meta = SCHEDULE_CATEGORIES[block.cat];
        return meta && meta.trackable;
    });

    if (!todayBlocks.length) {
        showToast("Nenhum bloco principal encontrado para hoje.");
        return;
    }

    const today = todayKey();
    let added = 0;
    todayBlocks.forEach((block, index) => {
        const meta = SCHEDULE_CATEGORIES[block.cat];
        const taskTitle = `${block.start}–${block.end} · ${block.title}`;
        const alreadyExists = tasks.some((item) => item.dueDate === today && item.title === taskTitle);
        if (alreadyExists) return;
        tasks.push({
            id: Date.now() + index + Math.random(),
            title: taskTitle,
            description: block.desc || `${todayInfo?.name || "Hoje"} · Cronograma semanal`,
            dueDate: today,
            priority: meta.priority,
            tags: ["cronograma", meta.tag],
            completed: Boolean(scheduleState.checked[`${scheduleState.mode}:${block.id}`]),
            createdAt: new Date().toISOString()
        });
        added += 1;
    });

    if (!added) {
        showToast("Os blocos de hoje já estão na aba Tarefas.");
        return;
    }

    persistTasks();
    render();
    showToast(`${added} bloco(s) de hoje enviados para Tarefas.`);
}

function computeScheduleStats() {
    const plan = getActivePlan();
    const stats = {
        meditacao: 0, meditacaoCount: 0,
        trabalho: 0,
        pos1: 0, pos2: 0, pos3: 0, posplan: 0,
        academia: 0, academiaCount: 0,
        cs2: 0,
        trackableTotal: 0,
        trackableDone: 0,
        posDays: { pos1: [], pos2: [], pos3: [] }
    };

    SCHEDULE_DAYS.forEach((day) => {
        (plan[day.id] || []).forEach((block) => {
            const mins = calcDurationMinutes(block.start, block.end);
            const meta = SCHEDULE_CATEGORIES[block.cat];
            if (block.cat === "meditacao") { stats.meditacao += mins; stats.meditacaoCount += 1; }
            if (block.cat === "trabalho") stats.trabalho += mins;
            if (block.cat === "pos1") { stats.pos1 += mins; if (!stats.posDays.pos1.includes(day.short)) stats.posDays.pos1.push(day.short); }
            if (block.cat === "pos2") { stats.pos2 += mins; if (!stats.posDays.pos2.includes(day.short)) stats.posDays.pos2.push(day.short); }
            if (block.cat === "pos3") { stats.pos3 += mins; if (!stats.posDays.pos3.includes(day.short)) stats.posDays.pos3.push(day.short); }
            if (block.cat === "posplan") stats.posplan += mins;
            if (block.cat === "academia") { stats.academia += mins; stats.academiaCount += 1; }
            if (block.cat === "cs2") stats.cs2 += mins;
            if (meta?.trackable) {
                stats.trackableTotal += 1;
                if (scheduleState.checked[`${scheduleState.mode}:${block.id}`]) {
                    stats.trackableDone += 1;
                }
            }
        });
    });

    return stats;
}

function renderSchedule() {
    if (!elements.scheduleBoard) return;
    const isHome = scheduleState.mode === "home";
    const stats = computeScheduleStats();
    const pct = stats.trackableTotal ? Math.round((stats.trackableDone / stats.trackableTotal) * 100) : 0;

    elements.scheduleModeLabel.textContent = isHome ? "Rotina semanal · Home Office" : "Rotina semanal · Presencial (+30m)";
    elements.scheduleCsCutoff.textContent = isHome ? "22:05" : "21:55";
    if (elements.scheduleNavCount) {
        elements.scheduleNavCount.textContent = stats.trackableDone ? `${pct}%` : "7d";
    }

    document.querySelectorAll("[data-schedule-mode]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.scheduleMode === scheduleState.mode);
    });
    document.querySelectorAll("[data-schedule-layout]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.scheduleLayout === scheduleState.layout);
    });

    renderScheduleKpis(stats, pct);
    renderSchedulePosGrid(stats);
    renderScheduleFilters();
    renderScheduleBoard();
    if (currentView === "schedule") updateProgress();
}

function renderScheduleKpis(stats, pct) {
    const posTotal = stats.pos1 + stats.pos2 + stats.pos3;
    const cards = [
        { label: "Meditação", value: formatDurationHours(stats.meditacao), note: `${stats.meditacaoCount}x manhã`, color: "var(--cat-meditacao)" },
        { label: "3 Pós-Grad.", value: formatDurationHours(posTotal), note: stats.posplan ? `+ ${formatDurationHours(stats.posplan)} plan.` : "Distribuídas", color: "var(--cat-pos1)" },
        { label: "Academia", value: `${stats.academiaCount}x / sem`, note: formatDurationHours(stats.academia), color: "var(--cat-academia)" },
        { label: "CS2", value: formatDurationHours(stats.cs2), note: "Diário + FDS", color: "var(--cat-cs2)" },
        { label: "Trabalho", value: formatDurationHours(stats.trabalho), note: "Seg–Qui 18h · Sex 12h", color: "var(--cat-trabalho)" },
        { label: "Concluídos", value: `${pct}%`, note: `${stats.trackableDone} de ${stats.trackableTotal} blocos`, color: "var(--accent)" }
    ];

    elements.scheduleKpis.innerHTML = cards.map((card) => `
        <article class="schedule-kpi-card" style="--kpi-color: ${card.color}">
            <span>${card.label}</span>
            <strong>${card.value}</strong>
            <small>${card.note}</small>
        </article>
    `).join("");
}

function renderSchedulePosGrid(stats = computeScheduleStats()) {
    const posTotal = stats.pos1 + stats.pos2 + stats.pos3;
    elements.schedulePosBadge.textContent = `${formatDurationHours(posTotal)} / semana`;

    const items = [
        { key: "pos1", color: "var(--cat-pos1)", mins: stats.pos1, days: stats.posDays.pos1, hint: "Aulas + Prática" },
        { key: "pos2", color: "var(--cat-pos2)", mins: stats.pos2, days: stats.posDays.pos2, hint: "Aulas + Projeto" },
        { key: "pos3", color: "var(--cat-pos3)", mins: stats.pos3, days: stats.posDays.pos3, hint: "Aulas + Revisão" }
    ];

    elements.schedulePosGrid.innerHTML = items.map((item) => {
        const isEditing = editingPosKey === item.key;
        return `
            <article class="schedule-pos-card" style="--pos-color: ${item.color}">
                <div class="schedule-pos-top">
                    ${isEditing ? `
                        <input class="field-input" id="posRenameInput-${item.key}" type="text" maxlength="60" value="${escapeHtml(scheduleState.posNames[item.key])}" data-pos-input="${item.key}">
                    ` : `
                        <span class="schedule-pos-name">${escapeHtml(scheduleState.posNames[item.key])}</span>
                    `}
                    <span class="schedule-pos-hours">${formatDurationHours(item.mins)}</span>
                </div>
                <div class="schedule-pos-meta">
                    <span>${item.days.length ? item.days.join(" + ") : "Sem bloco"} · ${item.hint}</span>
                    ${isEditing ? "" : `<button class="schedule-pos-rename" type="button" data-rename-pos="${item.key}">Renomear</button>`}
                </div>
            </article>
        `;
    }).join("");

    elements.schedulePosGrid.querySelectorAll("[data-rename-pos]").forEach((btn) => {
        btn.addEventListener("click", () => startRenamePos(btn.dataset.renamePos));
    });
    elements.schedulePosGrid.querySelectorAll("[data-pos-input]").forEach((input) => {
        input.addEventListener("blur", () => commitRenamePos(input.dataset.posInput));
        input.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                commitRenamePos(input.dataset.posInput);
            }
            if (event.key === "Escape") {
                editingPosKey = null;
                renderSchedulePosGrid();
            }
        });
    });
}

function renderScheduleFilters() {
    elements.scheduleFilters.innerHTML = SCHEDULE_FILTERS.map((filter) => `
        <button class="schedule-filter-chip ${scheduleState.filter === filter.id ? "active" : ""}" type="button" data-schedule-filter="${filter.id}">
            ${filter.label}
        </button>
    `).join("");

    elements.scheduleFilters.querySelectorAll("[data-schedule-filter]").forEach((btn) => {
        btn.addEventListener("click", () => setScheduleFilter(btn.dataset.scheduleFilter));
    });
}

function renderScheduleDayCard(day, todayId) {
    const plan = getActivePlan();
    const allBlocks = (plan[day.id] || []).slice().sort((first, second) => first.start.localeCompare(second.start));
    const visibleBlocks = scheduleState.filter === "all"
        ? allBlocks
        : allBlocks.filter((block) => SCHEDULE_CATEGORIES[block.cat]?.filterGroup === scheduleState.filter);

    const trackable = allBlocks.filter((block) => SCHEDULE_CATEGORIES[block.cat]?.trackable);
    const doneCount = trackable.filter((block) => scheduleState.checked[`${scheduleState.mode}:${block.id}`]).length;
    const isToday = day.id === todayId;

    return `
        <article class="schedule-day-card ${isToday ? "is-today" : ""}" data-day-id="${day.id}">
            <div class="schedule-day-header">
                <div>
                    <div class="schedule-day-title-row">
                        <h3>${day.name}</h3>
                        ${isToday ? `<span class="schedule-today-badge">Hoje</span>` : ""}
                    </div>
                    <p>${day.subtitle}</p>
                </div>
                <span class="schedule-day-progress">${doneCount}/${trackable.length}</span>
            </div>
            <div class="schedule-blocks">
                ${visibleBlocks.length ? visibleBlocks.map((block) => createScheduleBlockMarkup(day.id, block)).join("") : `<p class="schedule-empty-day">Nenhum bloco nesta categoria.</p>`}
            </div>
        </article>
    `;
}

function createScheduleBlockMarkup(dayId, block) {
    const meta = SCHEDULE_CATEGORIES[block.cat] || SCHEDULE_CATEGORIES.rotina;
    const mins = calcDurationMinutes(block.start, block.end);
    const isDone = Boolean(scheduleState.checked[`${scheduleState.mode}:${block.id}`]);

    return `
        <div class="schedule-block cat-${block.cat} ${isDone ? "completed" : ""}" data-day-id="${dayId}" data-block-id="${block.id}">
            ${meta.trackable ? `
                <button class="schedule-check" type="button" data-sched-action="toggle" aria-label="${isDone ? "Desmarcar bloco" : "Concluir bloco"}">
                    ${isDone ? "✓" : ""}
                </button>
            ` : `<span class="schedule-dot-spacer" aria-hidden="true">·</span>`}
            <div class="schedule-block-body">
                <div class="schedule-block-time">
                    <span>${block.start}–${block.end}</span>
                    <span>·</span>
                    <span>${formatDurationHours(mins)}</span>
                    <span class="schedule-block-cat">${meta.label}</span>
                </div>
                <div class="schedule-block-title">${escapeHtml(block.title)}</div>
                ${block.desc ? `<p class="schedule-block-desc">${escapeHtml(block.desc)}</p>` : ""}
            </div>
            <div class="schedule-block-actions">
                <button class="schedule-mini-btn" type="button" data-sched-action="edit" aria-label="Editar bloco">Editar</button>
                <button class="schedule-mini-btn delete" type="button" data-sched-action="delete" aria-label="Excluir bloco">×</button>
            </div>
        </div>
    `;
}

function renderScheduleBoard() {
    const todayId = getCurrentWeekdayId();
    const useDayLayout = window.innerWidth <= 600 || scheduleState.layout === "day";

    if (useDayLayout) {
        elements.scheduleDayTabs.hidden = false;
        elements.scheduleDayTabs.innerHTML = SCHEDULE_DAYS.map((day) => `
            <button class="schedule-day-tab ${scheduleState.selectedDay === day.id ? "active" : ""}" type="button" data-select-day="${day.id}">
                ${day.short}${day.id === todayId ? " · Hoje" : ""}
            </button>
        `).join("");

        elements.scheduleDayTabs.querySelectorAll("[data-select-day]").forEach((btn) => {
            btn.addEventListener("click", () => selectScheduleDay(btn.dataset.selectDay));
        });

        const selected = SCHEDULE_DAYS.find((day) => day.id === scheduleState.selectedDay) || SCHEDULE_DAYS[0];
        elements.scheduleBoard.innerHTML = renderScheduleDayCard(selected, todayId);
    } else {
        elements.scheduleDayTabs.hidden = true;
        const workweek = SCHEDULE_DAYS.filter((day) => day.group === "workweek");
        const weekend = SCHEDULE_DAYS.filter((day) => day.group === "weekend");

        elements.scheduleBoard.innerHTML = `
            <section class="schedule-group">
                <div class="schedule-group-heading">
                    <span class="eyebrow">Segunda a Quinta · Expediente 07:30 – 18:00</span>
                    <small>Marque os blocos conforme concluir no dia</small>
                </div>
                <div class="schedule-grid-workweek">
                    ${workweek.map((day) => renderScheduleDayCard(day, todayId)).join("")}
                </div>
            </section>
            <section class="schedule-group">
                <div class="schedule-group-heading">
                    <span class="eyebrow">Sexta a Domingo · Meio expediente + Fim de semana</span>
                    <small>Blocos práticos das pós, 4º e 5º treinos e CS2 livre</small>
                </div>
                <div class="schedule-grid-weekend">
                    ${weekend.map((day) => renderScheduleDayCard(day, todayId)).join("")}
                </div>
            </section>
        `;
    }

    elements.scheduleBoard.querySelectorAll("[data-sched-action]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const card = btn.closest("[data-block-id]");
            if (!card) return;
            const dayId = card.dataset.dayId;
            const blockId = card.dataset.blockId;
            const action = btn.dataset.schedAction;
            if (action === "toggle") toggleScheduleBlock(blockId);
            if (action === "edit") openScheduleModal(dayId, blockId);
            if (action === "delete") deleteScheduleBlock(dayId, blockId);
        });
    });
}
