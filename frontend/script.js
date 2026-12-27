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
    scheduleNavCount: document.getElementById("scheduleNavCount"),
    analyticsNavCount: document.getElementById("analyticsNavCount"),
    analyticsView: document.getElementById("analyticsView"),
    analyticsWeekPeriod: document.getElementById("analyticsWeekPeriod"),
    analyticsOverallPct: document.getElementById("analyticsOverallPct"),
    analyticsOverallNote: document.getElementById("analyticsOverallNote"),
    analyticsBestCat: document.getElementById("analyticsBestCat"),
    analyticsBestNote: document.getElementById("analyticsBestNote"),
    analyticsWeakCat: document.getElementById("analyticsWeakCat"),
    analyticsWeakNote: document.getElementById("analyticsWeakNote"),
    analyticsHoursDone: document.getElementById("analyticsHoursDone"),
    analyticsHoursNote: document.getElementById("analyticsHoursNote"),
    analyticsCategoryChart: document.getElementById("analyticsCategoryChart"),
    analyticsWeekdayChart: document.getElementById("analyticsWeekdayChart"),
    analyticsWeekdayLabels: document.getElementById("analyticsWeekdayLabels"),
    analyticsDayInsight: document.getElementById("analyticsDayInsight"),
    analyticsTrendBadge: document.getElementById("analyticsTrendBadge"),
    analyticsHistoryChart: document.getElementById("analyticsHistoryChart"),
    analyticsHistoryLabels: document.getElementById("analyticsHistoryLabels"),
    analyticsHistoryCount: document.getElementById("analyticsHistoryCount"),
    analyticsHistoryList: document.getElementById("analyticsHistoryList"),
    analyticsHistoryEmpty: document.getElementById("analyticsHistoryEmpty"),
    storageStatus: document.getElementById("storageStatus"),
    cloudStatusPill: document.getElementById("cloudStatusPill"),
    importBackupInput: document.getElementById("importBackupInput"),
    cloudModal: document.getElementById("cloudModal"),
    cloudForm: document.getElementById("cloudForm"),
    cloudModalStatus: document.getElementById("cloudModalStatus"),
    cloudModalStatusTitle: document.getElementById("cloudModalStatusTitle"),
    cloudModalStatusDesc: document.getElementById("cloudModalStatusDesc"),
    cloudTokenInput: document.getElementById("cloudTokenInput"),
    cloudGistIdInput: document.getElementById("cloudGistIdInput"),
    cloudMessage: document.getElementById("cloudMessage"),
    cloudConnectedActions: document.getElementById("cloudConnectedActions"),
    cloudConnectSubmit: document.getElementById("cloudConnectSubmit"),
    categoryModal: document.getElementById("categoryModal"),
    categoryForm: document.getElementById("categoryForm"),
    categoryEditorGrid: document.getElementById("categoryEditorGrid")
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

const SCHEDULE_DAYS = [
    { id: "seg", short: "Seg", name: "Segunda-feira", jsDay: 1, group: "workweek", subtitle: "Expediente 07:30–18h · Treino A" },
    { id: "ter", short: "Ter", name: "Terça-feira", jsDay: 2, group: "workweek", subtitle: "Expediente 07:30–18h · Treino B" },
    { id: "qua", short: "Qua", name: "Quarta-feira", jsDay: 3, group: "workweek", subtitle: "Descanso da academia · +Jogos" },
    { id: "qui", short: "Qui", name: "Quinta-feira", jsDay: 4, group: "workweek", subtitle: "Expediente 07:30–18h · Treino C" },
    { id: "sex", short: "Sex", name: "Sexta-feira", jsDay: 5, group: "weekend", subtitle: "Trabalho 12h · Academia até 16h · Pôr do sol" },
    { id: "sab", short: "Sáb", name: "Sábado", jsDay: 6, group: "weekend", subtitle: "Culto 09h–12h · Guarda até o pôr do sol · Noite livre" },
    { id: "dom", short: "Dom", name: "Domingo", jsDay: 0, group: "weekend", subtitle: "Full Stack manhã · Jogos tarde · Academia 19h–20h15" }
];

const SCHEDULE_CATEGORIES = {
    meditacao: { label: "Meditação", filterGroup: "meditacao", tag: "meditação", priority: "high", trackable: true, color: "var(--cat-meditacao)" },
    trabalho: { label: "Trabalho", filterGroup: "trabalho", tag: "trabalho", priority: "normal", trackable: true, color: "var(--cat-trabalho)" },
    pos1: { label: "Pós 1", filterGroup: "pos", tag: "pós-graduação", priority: "high", trackable: true, color: "var(--cat-pos1)" },
    pos2: { label: "Pós 2", filterGroup: "pos", tag: "pós-graduação", priority: "high", trackable: true, color: "var(--cat-pos2)" },
    pos3: { label: "Pós 3", filterGroup: "pos", tag: "pós-graduação", priority: "high", trackable: true, color: "var(--cat-pos3)" },
    posplan: { label: "Planejamento", filterGroup: "pos", tag: "pós-graduação", priority: "normal", trackable: true, color: "var(--cat-pos1)" },
    academia: { label: "Academia", filterGroup: "academia", tag: "academia", priority: "normal", trackable: true, color: "var(--cat-academia)" },
    cs2: { label: "Jogos", filterGroup: "cs2", tag: "jogos", priority: "low", trackable: true, color: "var(--cat-cs2)" },
    rotina: { label: "Rotina", filterGroup: "rotina", tag: "rotina", priority: "low", trackable: false, color: "var(--faint)" },
    lazer: { label: "Lazer", filterGroup: "rotina", tag: "lazer", priority: "low", trackable: false, color: "var(--cat-lazer)" }
};

const DEFAULT_CATEGORY_NAMES = {
    meditacao: "Meditação",
    trabalho: "Trabalho",
    pos1: "Desenvolvimento de Sistemas com Java e PHP",
    pos2: "Desenvolvimento Full Stack",
    pos3: "Engenharia de Software",
    posplan: "Planejamento",
    academia: "Academia",
    cs2: "Jogos",
    rotina: "Rotina",
    lazer: "Lazer"
};

const CATEGORY_EDITOR_ORDER = [
    { key: "cs2", hint: "Jogos / entretenimento" },
    { key: "meditacao", hint: "Prática matinal" },
    { key: "academia", hint: "Treinos" },
    { key: "trabalho", hint: "Expediente" },
    { key: "pos1", hint: "1ª Pós-graduação" },
    { key: "pos2", hint: "2ª Pós-graduação" },
    { key: "pos3", hint: "3ª Pós-graduação" },
    { key: "posplan", hint: "Revisão semanal" },
    { key: "rotina", hint: "Refeições / sono" },
    { key: "lazer", hint: "Tempo livre" }
];

const LEGACY_POS_NAMES = {
    pos1: "Pós 1: PHP / Java",
    pos2: "Pós 2: Full Stack",
    pos3: "Pós 3: Programação"
};

const DEFAULT_POS_NAMES = {
    pos1: "Desenvolvimento de Sistemas com Java e PHP",
    pos2: "Desenvolvimento Full Stack",
    pos3: "Engenharia de Software"
};

const SCHEDULE_SCHEMA_VERSION = 4;
const CLOUD_CONFIG_KEY = "minha-lista-cloud-config";
const DATA_META_KEY = "minha-lista-meta";
const CLOUD_GIST_FILENAME = "minha-lista-dados.json";
const CLOUD_GIST_DESCRIPTION = "Minha lista — dados sincronizados na nuvem";

const ANALYTICS_CAT_COLORS = {
    meditacao: "var(--cat-meditacao)",
    pos1: "var(--cat-pos1)",
    pos2: "var(--cat-pos2)",
    pos3: "var(--cat-pos3)",
    posplan: "var(--cat-pos1)",
    academia: "var(--cat-academia)",
    cs2: "var(--cat-cs2)",
    trabalho: "var(--cat-trabalho)"
};

migrateLegacyScopedData();

let scheduleUpgradedOnLoad = false;
let tasks = loadTasks();
let transactions = loadTransactions();
let budgets = loadBudgets();
let scheduleState = loadScheduleState();
let weeklyHistory = loadWeeklyHistory();
let cloudConfig = loadCloudConfig();
let currentFilter = "today";
let currentView = "tasks";
let editingTaskId = null;
let editingScheduleRef = null;
let editingPosKey = null;
let toastTimer;
let cloudSyncTimer = null;
let cloudSyncInFlight = false;
let cloudDirty = false;
let cloudPendingPush = false;
let lastVisibilityCheck = Date.now();
let lastFocusedElement = null;

initializeTheme();
initializeDate();
ensureDailyScheduleTasks({ persist: false });
initializeEvents();
render();
renderFinance();
renderSchedule();
renderAnalytics();
updateCloudBadge();
updateStorageStatus(false);
initializeCloudSync();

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
        createdAt: task.createdAt || new Date().toISOString(),
        fromSchedule: Boolean(task.fromSchedule),
        scheduleBlockId: task.scheduleBlockId || null,
        scheduleMode: task.scheduleMode || null,
        scheduleCat: task.scheduleCat || null,
        scheduleStart: task.scheduleStart || null,
        scheduleEnd: task.scheduleEnd || null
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
        if (event.key === "Escape" && !elements.categoryModal.hidden) closeCategoryModal();
        if (event.key === "Escape" && !elements.cloudModal.hidden) closeCloudModal();
    });

    elements.taskForm.addEventListener("submit", saveTaskFromForm);
    document.getElementById("quickAddButton").addEventListener("click", addQuickTask);
    elements.quickTaskInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") addQuickTask();
    });
    document.getElementById("clearCompleted").addEventListener("click", clearCompleted);
    document.getElementById("restoreTodaySchedule").addEventListener("click", () => syncTodayScheduleToTasks({ includeDismissed: true }));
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
    document.getElementById("exportBackup").addEventListener("click", exportBackup);
    document.getElementById("importBackup").addEventListener("click", () => elements.importBackupInput?.click());
    elements.importBackupInput?.addEventListener("change", importBackupFile);
    document.getElementById("openCloudModal").addEventListener("click", openCloudModal);
    document.getElementById("syncCloudFromAnalytics").addEventListener("click", () => {
        if (cloudConfig.token) {
            syncCloudNow();
        } else {
            openCloudModal();
        }
    });
    document.getElementById("closeCloudModal").addEventListener("click", closeCloudModal);
    document.getElementById("cancelCloud").addEventListener("click", closeCloudModal);
    elements.cloudModal.addEventListener("click", (event) => {
        if (event.target === elements.cloudModal) closeCloudModal();
    });
    elements.cloudForm.addEventListener("submit", connectAndSyncCloud);
    document.getElementById("toggleCloudToken").addEventListener("click", toggleCloudTokenVisibility);
    document.getElementById("cloudCopyToken").addEventListener("click", copyCloudToken);
    document.getElementById("cloudPullNow").addEventListener("click", () => pullFromCloud({ forceApply: true }));
    document.getElementById("cloudPushNow").addEventListener("click", () => pushToCloud({ silent: false }));
    document.getElementById("cloudDisconnect").addEventListener("click", disconnectCloud);
    document.getElementById("saveWeekSnapshot").addEventListener("click", saveCurrentWeekSnapshot);
    document.getElementById("emptySaveWeek").addEventListener("click", saveCurrentWeekSnapshot);

    window.addEventListener("online", () => {
        if (cloudConfig.token) {
            if (cloudDirty) {
                pushToCloud({ silent: true });
            } else {
                syncCloudNow({ silent: true });
            }
        }
    });
    window.addEventListener("pagehide", flushCloudPushKeepalive);
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            flushCloudPushKeepalive();
            return;
        }
        if (cloudConfig.token && Date.now() - lastVisibilityCheck > 15000) {
            lastVisibilityCheck = Date.now();
            syncCloudNow({ silent: true });
        }
    });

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
    document.getElementById("syncTodayToTasks").addEventListener("click", () => syncTodayScheduleToTasks({ includeDismissed: true }));
    document.getElementById("openCategoryModal").addEventListener("click", openCategoryModal);
    document.getElementById("closeCategoryModal").addEventListener("click", closeCategoryModal);
    document.getElementById("cancelCategories").addEventListener("click", closeCategoryModal);
    elements.categoryModal.addEventListener("click", (event) => {
        if (event.target === elements.categoryModal) closeCategoryModal();
    });
    elements.categoryForm.addEventListener("submit", saveCategoryNames);
    document.getElementById("resetCategoryNames").addEventListener("click", resetCategoryNames);

    let scheduleLastMobile = window.innerWidth <= 600;
    window.addEventListener("resize", () => {
        const nowMobile = window.innerWidth <= 600;
        if (nowMobile !== scheduleLastMobile && !editingPosKey) {
            scheduleLastMobile = nowMobile;
            if (currentView === "schedule") renderSchedule();
        }
    });
}

function migrateLegacyScopedData() {
    const keys = ["tarefas", "financas-pessoais", "orcamentos-pessoais", "cronograma-semanal", "historico-semanal"];
    try {
        keys.forEach((baseKey) => {
            if (localStorage.getItem(baseKey)) return;
            for (let i = 0; i < localStorage.length; i += 1) {
                const key = localStorage.key(i);
                if (key && key.startsWith(`${baseKey}:`)) {
                    const value = localStorage.getItem(key);
                    if (value) {
                        localStorage.setItem(baseKey, value);
                        break;
                    }
                }
            }
        });
    } catch {
        // Ignore storage access errors
    }
}

function getLocalUpdatedAt() {
    try {
        const meta = JSON.parse(localStorage.getItem(DATA_META_KEY) || "{}");
        return meta.updatedAt || "";
    } catch {
        return "";
    }
}

function setLocalUpdatedAt(isoString) {
    localStorage.setItem(DATA_META_KEY, JSON.stringify({ updatedAt: isoString }));
}

function markLocalDataChanged(triggerCloud = true) {
    setLocalUpdatedAt(new Date().toISOString());
    if (triggerCloud && cloudConfig.token) {
        cloudDirty = true;
        updateStorageStatus(true);
        scheduleCloudPush();
        return;
    }
    updateStorageStatus(true);
}

function updateStorageStatus(justSaved = true) {
    if (!elements.storageStatus) return;
    if (cloudConfig.token && cloudConfig.lastSyncAt) {
        const syncTime = new Date(cloudConfig.lastSyncAt).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
        elements.storageStatus.textContent = justSaved
            ? `Salvo localmente · sincronizando nuvem...`
            : `Nuvem sincronizada às ${syncTime}.`;
        return;
    }
    if (justSaved) {
        const now = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
        elements.storageStatus.textContent = `Salvo automaticamente às ${now}.`;
        return;
    }
    elements.storageStatus.textContent = "Salvo localmente. Conecte a nuvem para acessar no celular.";
}

function buildDataPayload() {
    return {
        version: 2,
        updatedAt: getLocalUpdatedAt() || new Date().toISOString(),
        theme: elements.body.dataset.theme || "light",
        tasks,
        transactions,
        budgets,
        schedule: scheduleState,
        weeklyHistory
    };
}

function applyDataPayload(data, { syncToCloud = false } = {}) {
    if (!data || typeof data !== "object") throw new Error("Formato inválido");

    if (Array.isArray(data.tasks)) {
        tasks = data.tasks.map(normalizeTask);
        localStorage.setItem(storageKey("tarefas"), JSON.stringify(tasks));
    }
    if (Array.isArray(data.transactions)) {
        transactions = data.transactions.map((item) => ({
            id: item.id || Date.now() + Math.random(),
            description: item.description || "Sem descrição",
            amount: Number(item.amount) || 0,
            type: item.type === "income" ? "income" : "expense",
            date: item.date || todayKey(),
            category: item.category || "Outros",
            payment: item.payment || ""
        }));
        localStorage.setItem(storageKey("financas-pessoais"), JSON.stringify(transactions));
    }
    if (data.budgets && typeof data.budgets === "object") {
        budgets = data.budgets;
        localStorage.setItem(storageKey("orcamentos-pessoais"), JSON.stringify(budgets));
    }
    if (data.schedule && typeof data.schedule === "object") {
        localStorage.setItem(storageKey("cronograma-semanal"), JSON.stringify(data.schedule));
        scheduleUpgradedOnLoad = false;
        scheduleState = loadScheduleState();
        if (scheduleUpgradedOnLoad) {
            syncToCloud = true;
            scheduleUpgradedOnLoad = false;
        }
    }
    if (Array.isArray(data.weeklyHistory)) {
        weeklyHistory = data.weeklyHistory;
        localStorage.setItem(storageKey("historico-semanal"), JSON.stringify(weeklyHistory));
    }
    if (data.theme === "dark" || data.theme === "light") {
        setTheme(data.theme);
    }

    setLocalUpdatedAt(data.updatedAt || new Date().toISOString());
    ensureDailyScheduleTasks({ persist: false });
    render();
    renderFinance();
    renderSchedule();
    renderAnalytics();
    if (syncToCloud && cloudConfig.token) {
        scheduleCloudPush();
    }
}

function exportBackup() {
    const payload = {
        ...buildDataPayload(),
        exportedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `minha-lista-backup-${todayKey()}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
    showToast("Backup baixado com sucesso.");
}

function importBackupFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
        try {
            const data = JSON.parse(String(reader.result || "{}"));
            applyDataPayload(data, { syncToCloud: true });
            updateStorageStatus(true);
            showToast("Backup restaurado com sucesso.");
        } catch {
            showToast("Arquivo de backup inválido.");
        }
    };
    reader.readAsText(file);
}

function switchView(view) {
    currentView = view;
    document.querySelectorAll(".app-nav").forEach((item) => item.classList.toggle("active", item.dataset.view === view));
    document.querySelectorAll(".tasks-view, .overview, .quick-add, .tasks-section, .task-filters").forEach((item) => {
        item.hidden = view !== "tasks";
    });
    elements.financeView.hidden = view !== "finance";
    elements.scheduleView.hidden = view !== "schedule";
    elements.analyticsView.hidden = view !== "analytics";
    if (view === "finance") renderFinance();
    if (view === "schedule") renderSchedule();
    if (view === "analytics") renderAnalytics();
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
    const sortByDailyOrder = (list) => list.slice().sort((a, b) => {
        if (a.scheduleStart && b.scheduleStart) return a.scheduleStart.localeCompare(b.scheduleStart);
        if (a.scheduleStart) return -1;
        if (b.scheduleStart) return 1;
        return String(a.createdAt || "").localeCompare(String(b.createdAt || ""));
    });

    if (currentFilter === "today") {
        return sortByDailyOrder(tasks.filter((task) => !task.completed && task.dueDate === today));
    }

    if (currentFilter === "upcoming") {
        return tasks.filter((task) => !task.completed && task.dueDate > today);
    }

    if (currentFilter === "completed") {
        return sortByDailyOrder(tasks.filter((task) => task.completed));
    }

    return sortByDailyOrder(tasks.filter((task) => !task.completed));
}

function createTaskMarkup(task) {
    const tags = task.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");
    const dueLabel = task.dueDate ? formatDueDate(task.dueDate) : "Sem vencimento";
    const priorityLabel = task.priority === "high" ? "Alta" : task.priority === "low" ? "Baixa" : "Normal";
    const isOverdue = !task.completed && task.dueDate && task.dueDate < todayKey();
    const schedCatClass = task.scheduleCat ? `sched-cat-${task.scheduleCat}` : "";
    const timePill = task.scheduleStart && task.scheduleEnd
        ? `<span class="schedule-time-pill">${escapeHtml(task.scheduleStart)}–${escapeHtml(task.scheduleEnd)}</span>`
        : "";

    return `
        <article class="task-card priority-${task.priority} ${schedCatClass} ${task.completed ? "completed" : ""} ${isOverdue ? "overdue" : ""}" data-task-id="${task.id}">
            <button class="check-button" type="button" data-action="toggle" aria-label="${task.completed ? "Marcar como pendente" : "Concluir tarefa"}">
                ${task.completed ? "✓" : ""}
            </button>
            <div class="task-content">
                <h3 class="task-title">${escapeHtml(task.title)}</h3>
                ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ""}
                <div class="task-meta">
                    ${timePill}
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
    if (currentView === "schedule" || currentView === "analytics") {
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
    if (task.scheduleBlockId) {
        const mode = task.scheduleMode || scheduleState.mode;
        const key = `${mode}:${task.scheduleBlockId}`;
        if (task.completed) {
            scheduleState.checked[key] = true;
        } else {
            delete scheduleState.checked[key];
        }
        localStorage.setItem(storageKey("cronograma-semanal"), JSON.stringify(scheduleState));
        renderSchedule();
        renderAnalytics();
    }
    persistTasks();
    render();
    showToast(task.completed ? "Tarefa concluída." : "Tarefa reaberta.");
}

function deleteTask(task) {
    if (!confirm(`Excluir “${task.title}”?`)) return;
    if (task.scheduleBlockId && task.dueDate === todayKey()) {
        if (!scheduleState.dismissedDaily || typeof scheduleState.dismissedDaily !== "object") {
            scheduleState.dismissedDaily = {};
        }
        const today = todayKey();
        const dismissed = new Set(scheduleState.dismissedDaily[today] || []);
        dismissed.add(task.scheduleBlockId);
        scheduleState.dismissedDaily = { [today]: [...dismissed] };
        localStorage.setItem(storageKey("cronograma-semanal"), JSON.stringify(scheduleState));
    }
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
    markLocalDataChanged(true);
    if (currentView === "analytics") renderAnalytics();
}

function storageKey(name) {
    return name;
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
    markLocalDataChanged(true);
    closeFinanceModal();
    renderFinance();
    showToast("Lançamento salvo.");
}

function deleteTransaction(id) {
    const transaction = transactions.find((item) => String(item.id) === String(id));
    if (!transaction || !confirm(`Excluir “${transaction.description}”?`)) return;
    transactions = transactions.filter((item) => String(item.id) !== String(id));
    localStorage.setItem(storageKey("financas-pessoais"), JSON.stringify(transactions));
    markLocalDataChanged(true);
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
    markLocalDataChanged(true);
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
                { id: "seg-7", start: "21:05", end: "22:45", cat: "cs2", title: "Jogos — Sessão Noturna", desc: "CS2 ou outros jogos · 1 a 2 partidas (evitar fila após 22:05)" },
                { id: "seg-8", start: "22:45", end: "23:00", cat: "rotina", title: "Desacelerar & Dormir", desc: "Desligar telas às 23:00 (7h de sono até 06:00)" }
            ],
            ter: [
                { id: "ter-1", start: "06:00", end: "06:30", cat: "meditacao", title: "Meditação Espiritual", desc: "Presença e clareza mental antes do trabalho" },
                { id: "ter-2", start: "06:30", end: "07:30", cat: "rotina", title: "Café da manhã & Preparo", desc: "Rotina matinal sem pressa" },
                { id: "ter-3", start: "07:30", end: "18:00", cat: "trabalho", title: "Trabalho", desc: "Expediente principal (com pausa de almoço)" },
                { id: "ter-4", start: "18:00", end: "19:10", cat: "academia", title: "Academia — Treino B", desc: "2º treino da semana" },
                { id: "ter-5", start: "19:10", end: "19:50", cat: "rotina", title: "Banho & Jantar", desc: "Recuperação pós-treino" },
                { id: "ter-6", start: "19:50", end: "21:05", cat: "pos2", title: names.pos2, desc: "Aulas gravadas + anotações rápidas" },
                { id: "ter-7", start: "21:05", end: "22:45", cat: "cs2", title: "Jogos — Sessão Noturna", desc: "CS2 ou outros jogos · 1 a 2 partidas" },
                { id: "ter-8", start: "22:45", end: "23:00", cat: "rotina", title: "Desacelerar & Dormir", desc: "Dormir às 23:00" }
            ],
            qua: [
                { id: "qua-1", start: "06:00", end: "06:30", cat: "meditacao", title: "Meditação Espiritual", desc: "Recarga espiritual no meio da semana" },
                { id: "qua-2", start: "06:30", end: "07:30", cat: "rotina", title: "Café da manhã & Preparo", desc: "Início de dia tranquilo" },
                { id: "qua-3", start: "07:30", end: "18:00", cat: "trabalho", title: "Trabalho", desc: "Expediente principal (com pausa de almoço)" },
                { id: "qua-4", start: "18:00", end: "18:45", cat: "rotina", title: "Descanso, Banho & Jantar", desc: "Dia off da academia para recuperação muscular" },
                { id: "qua-5", start: "18:45", end: "20:30", cat: "pos3", title: names.pos3, desc: "Bloco teórico de Engenharia de Software: aulas gravadas + anotações" },
                { id: "qua-6", start: "20:30", end: "22:45", cat: "cs2", title: "Jogos — Sessão Estendida", desc: "Maior janela útil da semana para jogar com calma" },
                { id: "qua-7", start: "22:45", end: "23:00", cat: "rotina", title: "Desacelerar & Dormir", desc: "Dormir às 23:00" }
            ],
            qui: [
                { id: "qui-1", start: "06:00", end: "06:30", cat: "meditacao", title: "Meditação Espiritual", desc: "Manutenção do foco na reta final dos dias cheios" },
                { id: "qui-2", start: "06:30", end: "07:30", cat: "rotina", title: "Café da manhã & Preparo", desc: "Último dia de expediente longo" },
                { id: "qui-3", start: "07:30", end: "18:00", cat: "trabalho", title: "Trabalho", desc: "Expediente principal (com pausa de almoço)" },
                { id: "qui-4", start: "18:00", end: "19:10", cat: "academia", title: "Academia — Treino C", desc: "3º treino após descanso de quarta" },
                { id: "qui-5", start: "19:10", end: "19:50", cat: "rotina", title: "Banho & Jantar", desc: "Pós-treino e pausa rápida" },
                { id: "qui-6", start: "19:50", end: "21:05", cat: "pos3", title: names.pos3, desc: "Bloco prático de Engenharia de Software: exercícios, modelagem e revisão" },
                { id: "qui-7", start: "21:05", end: "22:45", cat: "cs2", title: "Jogos — Sessão Noturna", desc: "1 a 2 partidas ou campanha/co-op" },
                { id: "qui-8", start: "22:45", end: "23:00", cat: "rotina", title: "Desacelerar & Dormir", desc: "Dormir às 23:00 — amanhã o trabalho termina às 12h" }
            ],
            sex: [
                { id: "sex-1", start: "06:00", end: "06:30", cat: "meditacao", title: "Meditação Espiritual", desc: "Gratidão pela semana concluída" },
                { id: "sex-2", start: "06:30", end: "07:30", cat: "rotina", title: "Café da manhã & Preparo", desc: "Preparo para o meio expediente" },
                { id: "sex-3", start: "07:30", end: "12:00", cat: "trabalho", title: "Trabalho (Meio Período)", desc: "Expediente encerra ao meio-dia" },
                { id: "sex-4", start: "12:00", end: "12:55", cat: "rotina", title: "Almoço & Descanso", desc: "Almoço tranquilo pós-expediente" },
                { id: "sex-5", start: "12:55", end: "14:40", cat: "pos1", title: names.pos1, desc: "Bloco prático: código, projetos e atividades de PHP/Java" },
                { id: "sex-6", start: "14:40", end: "15:00", cat: "rotina", title: "Pré-treino & Deslocamento", desc: "Sair no horário para aproveitar a academia antes de fechar" },
                { id: "sex-7", start: "15:00", end: "16:00", cat: "academia", title: "Academia — Treino D", desc: "4º treino (sexta com horário reduzido até 16h; à noite não abre)" },
                { id: "sex-8", start: "16:00", end: "17:40", cat: "rotina", title: "Banho & Preparo do Sábado", desc: "Deixar tudo pronto e tranquilo antes do pôr do sol" },
                { id: "sex-9", start: "17:40", end: "18:20", cat: "meditacao", title: "Culto de Pôr do Sol (Início do Sábado)", desc: "Recepção do sábado no pôr do sol · ajuste o horário conforme a estação" },
                { id: "sex-10", start: "18:20", end: "22:30", cat: "lazer", title: "Noite de Sábado — Deus & Família", desc: "Guarda do sábado em paz, família e descanso (sem estudos, academia ou jogos)" }
            ],
            sab: [
                { id: "sab-1", start: "07:30", end: "08:10", cat: "meditacao", title: "Meditação & Devocional", desc: "Oração, leitura bíblica e preparo do coração para o culto" },
                { id: "sab-2", start: "08:10", end: "09:00", cat: "rotina", title: "Café em Família & Preparo", desc: "Manhã tranquila antes de ir ao culto" },
                { id: "sab-3", start: "09:00", end: "12:00", cat: "meditacao", title: "Culto na Igreja", desc: "Tempo dedicado a Deus, adoração e comunhão" },
                { id: "sab-4", start: "12:00", end: "14:00", cat: "lazer", title: "Almoço em Família", desc: "Almoço especial e convivência sem pressa" },
                { id: "sab-5", start: "14:00", end: "17:40", cat: "lazer", title: "Tarde de Sábado — Deus & Família", desc: "Tempo de qualidade com Deus e família até o pôr do sol (sem estudos e sem jogos)" },
                { id: "sab-6", start: "17:40", end: "18:15", cat: "meditacao", title: "Culto de Pôr do Sol (Fim do Sábado)", desc: "Gratidão e encerramento da guarda do sábado" },
                { id: "sab-7", start: "18:15", end: "23:00", cat: "lazer", title: "Noite Livre — Academia (19h–21h), Estudos ou Jogos", desc: "Após o pôr do sol: livre para treinar (academia 19h–21h), estudar ou jogar" }
            ],
            dom: [
                { id: "dom-1", start: "08:00", end: "08:35", cat: "meditacao", title: "Meditação Espiritual", desc: "Conexão espiritual, silêncio e renovação" },
                { id: "dom-2", start: "08:35", end: "09:30", cat: "rotina", title: "Café da Manhã Reforçado", desc: "Manhã tranquila sem pressa" },
                { id: "dom-3", start: "09:30", end: "11:15", cat: "pos2", title: names.pos2, desc: "Bloco prático: projetos práticos e revisões de Full Stack" },
                { id: "dom-4", start: "11:15", end: "14:00", cat: "rotina", title: "Almoço de Domingo & Descanso", desc: "Almoço calmo em família e descanso" },
                { id: "dom-5", start: "14:00", end: "18:00", cat: "cs2", title: "Jogos — Sessão de Domingo", desc: "4h livres para jogar sem culpa" },
                { id: "dom-6", start: "18:00", end: "19:00", cat: "rotina", title: "Lanche, Pré-treino & Preparo da Semana", desc: "Organizar roupas/marmitas e se preparar para a academia" },
                { id: "dom-7", start: "19:00", end: "20:15", cat: "academia", title: "Academia — Treino E", desc: "5º treino no horário de fim de semana (19h às 21h)" },
                { id: "dom-8", start: "20:15", end: "21:00", cat: "rotina", title: "Banho & Jantar", desc: "Pós-treino e descanso" },
                { id: "dom-9", start: "21:00", end: "21:30", cat: "posplan", title: "Planejamento das 3 Pós", desc: "Checar prazos de provas/entregas e aulas da semana" },
                { id: "dom-10", start: "21:30", end: "22:45", cat: "lazer", title: "Descanso Leve & Sono Cedo", desc: "Relaxar para começar segunda descansado" }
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
                { id: "p-seg-8", start: "20:05", end: "21:20", cat: "pos1", title: names.pos1, desc: "Aulas gravadas + anotações" },
                { id: "p-seg-9", start: "21:20", end: "22:35", cat: "cs2", title: "Jogos — Sessão Noturna", desc: "CS2 ou outros jogos (evitar fila nova após 21:55)" },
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
                { id: "p-ter-9", start: "21:15", end: "22:35", cat: "cs2", title: "Jogos — Sessão Noturna", desc: "1 a 2 partidas ou sessão casual" },
                { id: "p-ter-10", start: "22:35", end: "22:50", cat: "rotina", title: "Desacelerar & Dormir", desc: "Dormir às 22:50" }
            ],
            qua: [
                { id: "p-qua-1", start: "05:35", end: "06:05", cat: "meditacao", title: "Meditação Espiritual", desc: "Recarga espiritual no meio da semana" },
                { id: "p-qua-2", start: "06:05", end: "06:55", cat: "rotina", title: "Café & Preparo", desc: "Rotina matinal" },
                { id: "p-qua-3", start: "06:55", end: "07:30", cat: "rotina", title: "Deslocamento (Ida)", desc: "Trajeto até o trabalho" },
                { id: "p-qua-4", start: "07:30", end: "18:00", cat: "trabalho", title: "Trabalho Presencial", desc: "Expediente principal (com almoço)" },
                { id: "p-qua-5", start: "18:00", end: "18:30", cat: "rotina", title: "Deslocamento (Volta)", desc: "Retorno direto para casa (dia off de treino)" },
                { id: "p-qua-6", start: "18:30", end: "19:10", cat: "rotina", title: "Banho & Jantar Cedo", desc: "Recuperação muscular no meio da semana" },
                { id: "p-qua-7", start: "19:10", end: "21:00", cat: "pos3", title: names.pos3, desc: "Bloco teórico de Engenharia de Software: aulas + anotações" },
                { id: "p-qua-8", start: "21:00", end: "22:35", cat: "cs2", title: "Jogos — Sessão Estendida", desc: "Sessão mais longa no meio da semana" },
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
                { id: "p-qui-8", start: "20:05", end: "21:15", cat: "pos3", title: names.pos3, desc: "Bloco prático de Engenharia de Software: exercícios e revisão" },
                { id: "p-qui-9", start: "21:15", end: "22:35", cat: "cs2", title: "Jogos — Sessão Noturna", desc: "1 a 2 partidas ou campanha" },
                { id: "p-qui-10", start: "22:35", end: "22:50", cat: "rotina", title: "Desacelerar & Dormir", desc: "Dormir às 22:50 — sexta termina às 12h" }
            ],
            sex: [
                { id: "p-sex-1", start: "05:35", end: "06:05", cat: "meditacao", title: "Meditação Espiritual", desc: "Gratidão pela semana" },
                { id: "p-sex-2", start: "06:05", end: "06:55", cat: "rotina", title: "Café & Preparo", desc: "Última ida presencial da semana" },
                { id: "p-sex-3", start: "06:55", end: "07:30", cat: "rotina", title: "Deslocamento (Ida)", desc: "Trajeto até o trabalho" },
                { id: "p-sex-4", start: "07:30", end: "12:00", cat: "trabalho", title: "Trabalho (Meio Período)", desc: "Saída ao meio-dia" },
                { id: "p-sex-5", start: "12:00", end: "12:30", cat: "rotina", title: "Deslocamento (Volta)", desc: "Retorno para casa" },
                { id: "p-sex-6", start: "12:30", end: "13:05", cat: "rotina", title: "Almoço", desc: "Almoço prático pós-expediente" },
                { id: "p-sex-7", start: "13:05", end: "14:50", cat: "pos1", title: names.pos1, desc: "Bloco prático: código, projetos e atividades em PHP/Java" },
                { id: "p-sex-8", start: "14:50", end: "15:00", cat: "rotina", title: "Pré-treino & Saída", desc: "Ir para a academia antes do fechamento às 16h" },
                { id: "p-sex-9", start: "15:00", end: "16:00", cat: "academia", title: "Academia — Treino D", desc: "4º treino (sexta com horário reduzido até 16h; à noite não abre)" },
                { id: "p-sex-10", start: "16:00", end: "17:40", cat: "rotina", title: "Banho & Preparo do Sábado", desc: "Organização e preparo tranquilo para o sábado" },
                { id: "p-sex-11", start: "17:40", end: "18:20", cat: "meditacao", title: "Culto de Pôr do Sol (Início do Sábado)", desc: "Recepção do sábado no pôr do sol · ajuste o horário conforme a estação" },
                { id: "p-sex-12", start: "18:20", end: "22:30", cat: "lazer", title: "Noite de Sábado — Deus & Família", desc: "Guarda do sábado em paz, família e descanso (sem estudos, academia ou jogos)" }
            ],
            sab: [
                { id: "p-sab-1", start: "07:30", end: "08:10", cat: "meditacao", title: "Meditação & Devocional", desc: "Oração, leitura bíblica e preparo do coração para o culto" },
                { id: "p-sab-2", start: "08:10", end: "09:00", cat: "rotina", title: "Café em Família & Preparo", desc: "Manhã tranquila antes de ir ao culto" },
                { id: "p-sab-3", start: "09:00", end: "12:00", cat: "meditacao", title: "Culto na Igreja", desc: "Tempo dedicado a Deus, adoração e comunhão" },
                { id: "p-sab-4", start: "12:00", end: "14:00", cat: "lazer", title: "Almoço em Família", desc: "Almoço especial e convivência sem pressa" },
                { id: "p-sab-5", start: "14:00", end: "17:40", cat: "lazer", title: "Tarde de Sábado — Deus & Família", desc: "Tempo de qualidade com Deus e família até o pôr do sol (sem estudos e sem jogos)" },
                { id: "p-sab-6", start: "17:40", end: "18:15", cat: "meditacao", title: "Culto de Pôr do Sol (Fim do Sábado)", desc: "Gratidão e encerramento da guarda do sábado" },
                { id: "p-sab-7", start: "18:15", end: "23:00", cat: "lazer", title: "Noite Livre — Academia (19h–21h), Estudos ou Jogos", desc: "Após o pôr do sol: livre para treinar (academia 19h–21h), estudar ou jogar" }
            ],
            dom: [
                { id: "p-dom-1", start: "08:00", end: "08:35", cat: "meditacao", title: "Meditação Espiritual", desc: "Conexão espiritual, silêncio e renovação" },
                { id: "p-dom-2", start: "08:35", end: "09:30", cat: "rotina", title: "Café da Manhã Reforçado", desc: "Manhã tranquila sem pressa" },
                { id: "p-dom-3", start: "09:30", end: "11:20", cat: "pos2", title: names.pos2, desc: "Bloco prático: projetos e revisão de Full Stack" },
                { id: "p-dom-4", start: "11:20", end: "14:00", cat: "rotina", title: "Almoço de Domingo & Descanso", desc: "Almoço calmo em família e descanso" },
                { id: "p-dom-5", start: "14:00", end: "18:00", cat: "cs2", title: "Jogos — Sessão de Domingo", desc: "4h livres para jogar sem culpa" },
                { id: "p-dom-6", start: "18:00", end: "19:00", cat: "rotina", title: "Lanche, Pré-treino & Preparo da Semana", desc: "Organizar roupas/marmitas e se preparar para a academia" },
                { id: "p-dom-7", start: "19:00", end: "20:15", cat: "academia", title: "Academia — Treino E", desc: "5º treino no horário de fim de semana (19h às 21h)" },
                { id: "p-dom-8", start: "20:15", end: "21:00", cat: "rotina", title: "Banho & Jantar", desc: "Pós-treino e descanso" },
                { id: "p-dom-9", start: "21:00", end: "21:30", cat: "posplan", title: "Planejamento das 3 Pós", desc: "Checar prazos de provas/entregas e aulas da semana" },
                { id: "p-dom-10", start: "21:30", end: "22:45", cat: "lazer", title: "Descanso Leve & Sono Cedo", desc: "Relaxar para começar segunda descansado" }
            ]
        }
    };
}

function loadScheduleState() {
    const fallback = {
        scheduleVersion: SCHEDULE_SCHEMA_VERSION,
        mode: "home",
        layout: "week",
        filter: "all",
        selectedDay: getCurrentWeekdayId(),
        posNames: { ...DEFAULT_POS_NAMES },
        categoryNames: { ...DEFAULT_CATEGORY_NAMES },
        plans: createDefaultSchedulePlans(DEFAULT_POS_NAMES),
        checked: {},
        dismissedDaily: {}
    };
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey("cronograma-semanal")));
        if (!saved || typeof saved !== "object") return fallback;
        const rawPosNames = { ...DEFAULT_POS_NAMES, ...(saved.posNames || {}) };
        const posNames = { ...rawPosNames };
        let upgraded = false;
        ["pos1", "pos2", "pos3"].forEach((key) => {
            if (posNames[key] === LEGACY_POS_NAMES[key]) {
                posNames[key] = DEFAULT_POS_NAMES[key];
                upgraded = true;
            }
        });
        const hadCustomCategoryNames = Boolean(saved.categoryNames && typeof saved.categoryNames === "object");
        const categoryNames = {
            ...DEFAULT_CATEGORY_NAMES,
            ...(saved.categoryNames || {}),
            pos1: posNames.pos1,
            pos2: posNames.pos2,
            pos3: posNames.pos3
        };
        const defaultPlans = createDefaultSchedulePlans(posNames);
        const plans = {
            home: saved.plans?.home || defaultPlans.home,
            presencial: saved.plans?.presencial || defaultPlans.presencial
        };
        const checked = saved.checked && typeof saved.checked === "object" ? { ...saved.checked } : {};

        if ((saved.scheduleVersion || 1) < SCHEDULE_SCHEMA_VERSION) {
            const gamesLabel = categoryNames.cs2 || DEFAULT_CATEGORY_NAMES.cs2;
            const applyCustomGamesLabel = (blocks) => blocks.map((block) => (
                block.cat === "cs2" && block.title.startsWith("Jogos — ") && gamesLabel !== "Jogos"
                    ? { ...block, title: block.title.replace(/^Jogos — /, `${gamesLabel} — `) }
                    : block
            ));
            plans.home.sex = applyCustomGamesLabel(defaultPlans.home.sex);
            plans.home.sab = applyCustomGamesLabel(defaultPlans.home.sab);
            plans.home.dom = applyCustomGamesLabel(defaultPlans.home.dom);
            plans.presencial.seg = applyCustomGamesLabel(defaultPlans.presencial.seg);
            plans.presencial.sex = applyCustomGamesLabel(defaultPlans.presencial.sex);
            plans.presencial.sab = applyCustomGamesLabel(defaultPlans.presencial.sab);
            plans.presencial.dom = applyCustomGamesLabel(defaultPlans.presencial.dom);
            Object.keys(checked).forEach((key) => {
                if (/^(home|presencial):(p-)?(sex|sab|dom)-/.test(key)) delete checked[key];
            });
            upgraded = true;
        }

        if (upgraded || !hadCustomCategoryNames) {
            ["home", "presencial"].forEach((mode) => {
                SCHEDULE_DAYS.forEach((day) => {
                    (plans[mode][day.id] || []).forEach((block) => {
                        if (LEGACY_POS_NAMES[block.cat] && block.title === LEGACY_POS_NAMES[block.cat]) {
                            block.title = posNames[block.cat];
                            upgraded = true;
                        }
                        if (!hadCustomCategoryNames && block.cat === "cs2" && typeof block.title === "string" && block.title.startsWith("CS2 — ")) {
                            block.title = block.title.replace(/^CS2 — /, `${categoryNames.cs2} — `);
                            upgraded = true;
                        }
                    });
                });
            });
        }
        const loaded = {
            scheduleVersion: SCHEDULE_SCHEMA_VERSION,
            mode: saved.mode === "presencial" ? "presencial" : "home",
            layout: saved.layout === "day" ? "day" : "week",
            filter: saved.filter || "all",
            selectedDay: SCHEDULE_DAYS.some((d) => d.id === saved.selectedDay) ? saved.selectedDay : getCurrentWeekdayId(),
            posNames,
            categoryNames,
            plans,
            checked,
            dismissedDaily: saved.dismissedDaily && typeof saved.dismissedDaily === "object" ? saved.dismissedDaily : {}
        };
        if (upgraded || !hadCustomCategoryNames) {
            localStorage.setItem(storageKey("cronograma-semanal"), JSON.stringify(loaded));
            scheduleUpgradedOnLoad = true;
        }
        return loaded;
    } catch {
        return fallback;
    }
}

function getCategoryLabel(catKey) {
    if (catKey === "pos1" || catKey === "pos2" || catKey === "pos3") {
        return scheduleState?.posNames?.[catKey] || scheduleState?.categoryNames?.[catKey] || DEFAULT_CATEGORY_NAMES[catKey];
    }
    return scheduleState?.categoryNames?.[catKey] || DEFAULT_CATEGORY_NAMES[catKey] || SCHEDULE_CATEGORIES[catKey]?.label || catKey;
}

function getScheduleFilters() {
    return [
        { id: "all", label: "Tudo" },
        { id: "meditacao", label: getCategoryLabel("meditacao") },
        { id: "pos", label: "3 Pós-Graduações" },
        { id: "academia", label: getCategoryLabel("academia") },
        { id: "cs2", label: getCategoryLabel("cs2") },
        { id: "trabalho", label: getCategoryLabel("trabalho") },
        { id: "rotina", label: `${getCategoryLabel("rotina")} & ${getCategoryLabel("lazer")}` }
    ];
}

function persistScheduleState() {
    localStorage.setItem(storageKey("cronograma-semanal"), JSON.stringify(scheduleState));
    markLocalDataChanged(true);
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
    ensureDailyScheduleTasks({ persist: true, replaceModeTasks: true });
    persistScheduleState();
    render();
    renderSchedule();
    renderAnalytics();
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
    const isNowDone = !scheduleState.checked[key];
    if (isNowDone) {
        scheduleState.checked[key] = true;
    } else {
        delete scheduleState.checked[key];
    }
    const today = todayKey();
    let touchedTask = false;
    tasks.forEach((task) => {
        if (task.dueDate === today && task.scheduleBlockId === blockId) {
            task.completed = isNowDone;
            touchedTask = true;
        }
    });
    if (touchedTask) {
        localStorage.setItem(storageKey("tarefas"), JSON.stringify(tasks));
        render();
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
    const today = todayKey();
    tasks.forEach((task) => {
        if (task.dueDate === today && task.fromSchedule) {
            task.completed = false;
        }
    });
    localStorage.setItem(storageKey("tarefas"), JSON.stringify(tasks));
    persistScheduleState();
    render();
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
    scheduleState.dismissedDaily = {};
    ensureDailyScheduleTasks({ persist: true, replaceModeTasks: true });
    persistScheduleState();
    render();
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
            if (!scheduleState.categoryNames) scheduleState.categoryNames = { ...DEFAULT_CATEGORY_NAMES };
            scheduleState.categoryNames[posKey] = nextName;
            renameBlocksForCategory(posKey, prevName, nextName);
            ensureDailyScheduleTasks({ persist: true });
            persistScheduleState();
            render();
            showToast("Nome da pós atualizado.");
        }
    }
    editingPosKey = null;
    renderSchedule();
}

function renameBlocksForCategory(catKey, prevName, nextName) {
    if (!prevName || !nextName || prevName === nextName) return;
    ["home", "presencial"].forEach((mode) => {
        SCHEDULE_DAYS.forEach((day) => {
            (scheduleState.plans[mode][day.id] || []).forEach((block) => {
                if (block.cat !== catKey || typeof block.title !== "string") return;
                if (block.title === prevName) {
                    block.title = nextName;
                } else if (block.title.startsWith(`${prevName} — `)) {
                    block.title = `${nextName} — ${block.title.slice(prevName.length + 3)}`;
                }
            });
        });
    });
}

function openCategoryModal() {
    lastFocusedElement = document.activeElement;
    elements.categoryEditorGrid.innerHTML = CATEGORY_EDITOR_ORDER.map((item) => {
        const meta = SCHEDULE_CATEGORIES[item.key];
        const currentValue = getCategoryLabel(item.key);
        return `
            <label class="category-editor-field">
                <span class="category-editor-label">
                    <span class="analytics-cat-dot" style="background: ${meta.color}" aria-hidden="true"></span>
                    <span>${item.hint}</span>
                </span>
                <input class="field-input" type="text" name="${item.key}" maxlength="60" value="${escapeHtml(currentValue)}" required>
            </label>
        `;
    }).join("");
    elements.categoryModal.hidden = false;
    document.body.style.overflow = "hidden";
    elements.categoryEditorGrid.querySelector("input")?.focus();
}

function closeCategoryModal() {
    elements.categoryModal.hidden = true;
    document.body.style.overflow = "";
    lastFocusedElement?.focus();
}

function saveCategoryNames(event) {
    event.preventDefault();
    const formData = new FormData(elements.categoryForm);
    if (!scheduleState.categoryNames) scheduleState.categoryNames = { ...DEFAULT_CATEGORY_NAMES };
    CATEGORY_EDITOR_ORDER.forEach((item) => {
        const prevName = getCategoryLabel(item.key);
        const nextName = String(formData.get(item.key) || "").trim();
        if (!nextName) return;
        scheduleState.categoryNames[item.key] = nextName;
        if (item.key === "pos1" || item.key === "pos2" || item.key === "pos3") {
            scheduleState.posNames[item.key] = nextName;
        }
        if (nextName !== prevName) {
            renameBlocksForCategory(item.key, prevName, nextName);
        }
    });
    ensureDailyScheduleTasks({ persist: true });
    persistScheduleState();
    closeCategoryModal();
    render();
    renderSchedule();
    renderAnalytics();
    showToast("Categorias atualizadas.");
}

function resetCategoryNames() {
    if (!confirm("Restaurar os nomes padrão de todas as categorias?")) return;
    CATEGORY_EDITOR_ORDER.forEach((item) => {
        const prevName = getCategoryLabel(item.key);
        const nextName = DEFAULT_CATEGORY_NAMES[item.key];
        scheduleState.categoryNames[item.key] = nextName;
        if (item.key === "pos1" || item.key === "pos2" || item.key === "pos3") {
            scheduleState.posNames[item.key] = nextName;
        }
        if (nextName !== prevName) {
            renameBlocksForCategory(item.key, prevName, nextName);
        }
    });
    ensureDailyScheduleTasks({ persist: true });
    persistScheduleState();
    closeCategoryModal();
    render();
    renderSchedule();
    renderAnalytics();
    showToast("Categorias restauradas para o padrão.");
}

function updateCategoryOptionLabels() {
    if (!elements.scheduleCategory) return;
    Object.keys(DEFAULT_CATEGORY_NAMES).forEach((key) => {
        const opt = elements.scheduleCategory.querySelector(`option[value="${key}"]`);
        if (opt) opt.textContent = getCategoryLabel(key);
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
    ensureDailyScheduleTasks({ persist: true });
    persistScheduleState();
    closeScheduleModal();
    render();
    renderSchedule();
}

function deleteScheduleBlock(dayId, blockId) {
    const plan = getActivePlan();
    const list = plan[dayId] || [];
    const block = list.find((item) => item.id === blockId);
    if (!block || !confirm(`Excluir “${block.title}” (${block.start}–${block.end})?`)) return;
    plan[dayId] = list.filter((item) => item.id !== blockId);
    delete scheduleState.checked[`${scheduleState.mode}:${blockId}`];
    const today = todayKey();
    tasks = tasks.filter((task) => !(task.dueDate === today && task.fromSchedule && task.scheduleBlockId === blockId));
    localStorage.setItem(storageKey("tarefas"), JSON.stringify(tasks));
    persistScheduleState();
    render();
    renderSchedule();
    showToast("Bloco removido.");
}

function ensureDailyScheduleTasks({ persist = false, includeDismissed = false, replaceModeTasks = false } = {}) {
    const today = todayKey();
    const todayId = getCurrentWeekdayId();
    const todayInfo = SCHEDULE_DAYS.find((day) => day.id === todayId);
    const activeMode = scheduleState.mode;
    const todayBlocks = (getActivePlan()[todayId] || [])
        .filter((block) => SCHEDULE_CATEGORIES[block.cat]?.trackable)
        .slice()
        .sort((first, second) => first.start.localeCompare(second.start));

    if (includeDismissed && scheduleState.dismissedDaily?.[today]) {
        delete scheduleState.dismissedDaily[today];
    }
    const dismissedSet = new Set(scheduleState.dismissedDaily?.[today] || []);
    const validIds = new Set(todayBlocks.map((block) => block.id));

    let changed = false;
    const beforeLen = tasks.length;
    tasks = tasks.filter((task) => {
        if (!task.fromSchedule) return true;
        if (task.dueDate < today && !task.completed) return false;
        if (task.dueDate === today) {
            if (replaceModeTasks && task.scheduleMode && task.scheduleMode !== activeMode && !task.completed) return false;
            if (task.scheduleBlockId && !validIds.has(task.scheduleBlockId) && !task.completed) return false;
        }
        return true;
    });
    if (tasks.length !== beforeLen) changed = true;

    let added = 0;
    todayBlocks.forEach((block, index) => {
        if (dismissedSet.has(block.id)) return;
        const meta = SCHEDULE_CATEGORIES[block.cat];
        const catTag = getCategoryLabel(block.cat).toLowerCase();
        const isChecked = Boolean(scheduleState.checked[`${activeMode}:${block.id}`]);
        const legacyTitle = `${block.start}–${block.end} · ${block.title}`;

        const existing = tasks.find((item) => (
            item.dueDate === today && (
                (item.scheduleBlockId && item.scheduleBlockId === block.id) ||
                item.title === legacyTitle ||
                (item.fromSchedule && item.title === block.title && item.scheduleStart === block.start)
            )
        ));

        if (existing) {
            if (
                existing.title !== block.title ||
                existing.description !== (block.desc || `${todayInfo?.name || "Hoje"} · Cronograma semanal`) ||
                existing.scheduleStart !== block.start ||
                existing.scheduleEnd !== block.end ||
                existing.scheduleCat !== block.cat ||
                existing.scheduleMode !== activeMode ||
                existing.scheduleBlockId !== block.id ||
                existing.completed !== isChecked
            ) {
                existing.title = block.title;
                existing.description = block.desc || `${todayInfo?.name || "Hoje"} · Cronograma semanal`;
                existing.priority = meta.priority;
                existing.tags = ["rotina", catTag];
                existing.fromSchedule = true;
                existing.scheduleBlockId = block.id;
                existing.scheduleMode = activeMode;
                existing.scheduleCat = block.cat;
                existing.scheduleStart = block.start;
                existing.scheduleEnd = block.end;
                existing.completed = isChecked;
                changed = true;
            }
            return;
        }

        tasks.push({
            id: Date.now() + index + Math.random(),
            title: block.title,
            description: block.desc || `${todayInfo?.name || "Hoje"} · Cronograma semanal`,
            dueDate: today,
            priority: meta.priority,
            tags: ["rotina", catTag],
            completed: isChecked,
            createdAt: new Date().toISOString(),
            fromSchedule: true,
            scheduleBlockId: block.id,
            scheduleMode: activeMode,
            scheduleCat: block.cat,
            scheduleStart: block.start,
            scheduleEnd: block.end
        });
        added += 1;
        changed = true;
    });

    if (changed && persist) {
        localStorage.setItem(storageKey("tarefas"), JSON.stringify(tasks));
    }
    return { added, changed, totalTodayBlocks: todayBlocks.length };
}

function syncTodayScheduleToTasks({ includeDismissed = true } = {}) {
    const result = ensureDailyScheduleTasks({ persist: true, includeDismissed, replaceModeTasks: true });
    if (!result.totalTodayBlocks) {
        showToast("Nenhum bloco principal encontrado para hoje.");
        return;
    }
    if (!result.added && !result.changed) {
        showToast("Sua rotina de hoje já está sincronizada na tela Hoje.");
        return;
    }
    persistTasks();
    render();
    showToast(result.added ? `${result.added} item(ns) da rotina adicionados em Hoje.` : "Rotina de hoje atualizada.");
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
    if (elements.analyticsNavCount) {
        elements.analyticsNavCount.textContent = `${pct}%`;
    }
    if (currentView === "analytics") renderAnalytics();
    if (currentView === "schedule" || currentView === "analytics") updateProgress();
}

function renderScheduleKpis(stats, pct) {
    const posTotal = stats.pos1 + stats.pos2 + stats.pos3;
    const cards = [
        { label: getCategoryLabel("meditacao"), value: formatDurationHours(stats.meditacao), note: `${stats.meditacaoCount}x (manhã + sábado)`, color: "var(--cat-meditacao)" },
        { label: "3 Pós-Grad.", value: formatDurationHours(posTotal), note: stats.posplan ? `+ ${formatDurationHours(stats.posplan)} plan.` : "Distribuídas", color: "var(--cat-pos1)" },
        { label: getCategoryLabel("academia"), value: `${stats.academiaCount}x / sem`, note: formatDurationHours(stats.academia), color: "var(--cat-academia)" },
        { label: getCategoryLabel("cs2"), value: formatDurationHours(stats.cs2), note: "Seg–Qui + Dom (+Sáb noite)", color: "var(--cat-cs2)" },
        { label: getCategoryLabel("trabalho"), value: formatDurationHours(stats.trabalho), note: "Seg–Qui 18h · Sex 12h", color: "var(--cat-trabalho)" },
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
    elements.scheduleFilters.innerHTML = getScheduleFilters().map((filter) => `
        <button class="schedule-filter-chip ${scheduleState.filter === filter.id ? "active" : ""}" type="button" data-schedule-filter="${filter.id}">
            ${escapeHtml(filter.label)}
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
    const badgeLabel = (block.cat === "pos1" || block.cat === "pos2" || block.cat === "pos3")
        ? meta.label
        : getCategoryLabel(block.cat);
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
                    <span class="schedule-block-cat">${escapeHtml(badgeLabel)}</span>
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
                    <small>Guarda do sábado (pôr do sol sex–sáb) · Sábado à noite livre · Domingo fecha Full Stack e 5º treino</small>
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

/* =========================================================
   Desempenho Semanal & Histórico
   ========================================================= */
function loadWeeklyHistory() {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey("historico-semanal")));
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

function persistWeeklyHistory() {
    localStorage.setItem(storageKey("historico-semanal"), JSON.stringify(weeklyHistory));
    markLocalDataChanged(true);
}

function getCurrentWeekRange() {
    const now = new Date();
    const day = now.getDay();
    const diffToMonday = day === 0 ? -6 : 1 - day;
    const monday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + diffToMonday);
    const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6);
    const fmt = (date) => `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}`;
    const weekKey = `${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, "0")}-${String(monday.getDate()).padStart(2, "0")}`;
    return {
        weekKey,
        shortLabel: `${fmt(monday)}–${fmt(sunday)}`,
        fullLabel: `${fmt(monday)} a ${fmt(sunday)}/${sunday.getFullYear()}`
    };
}

function getAnalyticsCategoryLabel(catKey) {
    return getCategoryLabel(catKey);
}

function computeAnalyticsReport() {
    const plan = getActivePlan();
    const todayId = getCurrentWeekdayId();
    const catMap = {};
    const days = [];
    let totalBlocks = 0;
    let doneBlocks = 0;
    let plannedMins = 0;
    let doneMins = 0;

    SCHEDULE_DAYS.forEach((day) => {
        let dayTotal = 0;
        let dayDone = 0;
        let dayPlannedMins = 0;
        let dayDoneMins = 0;

        (plan[day.id] || []).forEach((block) => {
            const meta = SCHEDULE_CATEGORIES[block.cat];
            if (!meta?.trackable) return;
            const mins = calcDurationMinutes(block.start, block.end);
            const isDone = Boolean(scheduleState.checked[`${scheduleState.mode}:${block.id}`]);

            totalBlocks += 1;
            plannedMins += mins;
            dayTotal += 1;
            dayPlannedMins += mins;

            if (!catMap[block.cat]) {
                catMap[block.cat] = {
                    cat: block.cat,
                    label: getAnalyticsCategoryLabel(block.cat),
                    color: ANALYTICS_CAT_COLORS[block.cat] || "var(--accent)",
                    total: 0,
                    done: 0,
                    plannedMins: 0,
                    doneMins: 0
                };
            }
            catMap[block.cat].total += 1;
            catMap[block.cat].plannedMins += mins;

            if (isDone) {
                doneBlocks += 1;
                doneMins += mins;
                dayDone += 1;
                dayDoneMins += mins;
                catMap[block.cat].done += 1;
                catMap[block.cat].doneMins += mins;
            }
        });

        days.push({
            id: day.id,
            short: day.short,
            name: day.name,
            isToday: day.id === todayId,
            total: dayTotal,
            done: dayDone,
            plannedMins: dayPlannedMins,
            doneMins: dayDoneMins,
            pct: dayTotal ? Math.round((dayDone / dayTotal) * 100) : 0
        });
    });

    const categories = Object.values(catMap)
        .map((item) => ({
            ...item,
            pct: item.total ? Math.round((item.done / item.total) * 100) : 0
        }))
        .sort((first, second) => second.pct - first.pct || second.done - first.done || first.label.localeCompare(second.label));

    const pct = totalBlocks ? Math.round((doneBlocks / totalBlocks) * 100) : 0;
    const best = doneBlocks > 0 ? categories[0] : null;
    const sortedWeak = categories.slice().sort((first, second) => first.pct - second.pct || second.total - first.total);
    const weak = doneBlocks > 0 ? sortedWeak[0] : null;

    const tasksDone = tasks.filter((item) => item.completed).length;
    const tasksTotal = tasks.length;

    return {
        week: getCurrentWeekRange(),
        mode: scheduleState.mode,
        totalBlocks,
        doneBlocks,
        pct,
        plannedMins,
        doneMins,
        categories,
        days,
        best,
        weak,
        tasksDone,
        tasksTotal
    };
}

function saveCurrentWeekSnapshot() {
    const report = computeAnalyticsReport();
    const snapshot = {
        id: `week-${report.week.weekKey}`,
        weekKey: report.week.weekKey,
        shortLabel: report.week.shortLabel,
        fullLabel: report.week.fullLabel,
        savedAt: new Date().toISOString(),
        mode: report.mode,
        overallPct: report.pct,
        doneBlocks: report.doneBlocks,
        totalBlocks: report.totalBlocks,
        doneMins: report.doneMins,
        plannedMins: report.plannedMins,
        tasksDone: report.tasksDone,
        tasksTotal: report.tasksTotal,
        bestLabel: report.best ? report.best.label : "Nenhum",
        bestPct: report.best ? report.best.pct : 0,
        weakLabel: report.weak ? (report.weak.pct === 100 ? "Tudo 100%" : report.weak.label) : "Nenhum",
        weakPct: report.weak ? report.weak.pct : 0,
        categories: report.categories.map((item) => ({
            cat: item.cat,
            label: item.label,
            done: item.done,
            total: item.total,
            pct: item.pct
        }))
    };

    const existingIndex = weeklyHistory.findIndex((item) => item.weekKey === snapshot.weekKey);
    if (existingIndex >= 0) {
        weeklyHistory[existingIndex] = snapshot;
    } else {
        weeklyHistory.unshift(snapshot);
    }
    weeklyHistory.sort((first, second) => second.weekKey.localeCompare(first.weekKey));
    persistWeeklyHistory();
    renderAnalytics();
    showToast(`Semana ${snapshot.shortLabel} salva no histórico.`);

    if (report.doneBlocks > 0 && confirm("Semana salva no histórico! Deseja zerar o checklist do cronograma para iniciar uma nova semana?")) {
        const prefix = `${scheduleState.mode}:`;
        Object.keys(scheduleState.checked).forEach((key) => {
            if (key.startsWith(prefix)) delete scheduleState.checked[key];
        });
        persistScheduleState();
        renderSchedule();
        renderAnalytics();
    }
}

function deleteWeekSnapshot(id) {
    const item = weeklyHistory.find((entry) => entry.id === id);
    if (!item || !confirm(`Excluir o registro da semana ${item.shortLabel}?`)) return;
    weeklyHistory = weeklyHistory.filter((entry) => entry.id !== id);
    persistWeeklyHistory();
    renderAnalytics();
    showToast("Semana removida do histórico.");
}

function barTierClass(pct) {
    if (pct >= 75) return "good";
    if (pct >= 40) return "mid";
    if (pct > 0) return "low";
    return "";
}

function renderAnalytics() {
    if (!elements.analyticsView) return;
    const report = computeAnalyticsReport();

    elements.analyticsWeekPeriod.textContent = `Semana atual · ${report.week.fullLabel}`;
    elements.analyticsOverallPct.textContent = `${report.pct}%`;
    elements.analyticsOverallNote.textContent = `${report.doneBlocks} de ${report.totalBlocks} blocos · ${report.tasksDone}/${report.tasksTotal} tarefa(s)`;
    if (elements.analyticsNavCount) {
        elements.analyticsNavCount.textContent = `${report.pct}%`;
    }

    if (report.best) {
        elements.analyticsBestCat.textContent = report.best.label;
        elements.analyticsBestNote.textContent = `${report.best.pct}% (${report.best.done}/${report.best.total} blocos · ${formatDurationHours(report.best.doneMins)})`;
    } else {
        elements.analyticsBestCat.textContent = "—";
        elements.analyticsBestNote.textContent = "Marque blocos no Cronograma";
    }

    if (report.weak) {
        if (report.weak.pct === 100) {
            elements.analyticsWeakCat.textContent = "Tudo em dia!";
            elements.analyticsWeakNote.textContent = "100% em todas as áreas";
        } else {
            elements.analyticsWeakCat.textContent = report.weak.label;
            elements.analyticsWeakNote.textContent = `${report.weak.pct}% (${report.weak.done}/${report.weak.total} blocos)`;
        }
    } else {
        elements.analyticsWeakCat.textContent = "—";
        elements.analyticsWeakNote.textContent = "Sem blocos concluídos ainda";
    }

    elements.analyticsHoursDone.textContent = formatDurationHours(report.doneMins);
    elements.analyticsHoursNote.textContent = `de ${formatDurationHours(report.plannedMins)} planejadas`;

    // Category performance horizontal chart
    elements.analyticsCategoryChart.innerHTML = report.categories.map((item) => {
        const badgeClass = item.pct >= 80 ? "strong" : item.pct >= 50 ? "mid" : "weak";
        const badgeText = item.pct >= 80 ? "Mandando bem" : item.pct >= 50 ? "No caminho" : "Atenção";
        return `
            <div class="analytics-cat-row" style="--row-color: ${item.color}">
                <div class="analytics-cat-head">
                    <div class="analytics-cat-left">
                        <span class="analytics-cat-dot" aria-hidden="true"></span>
                        <span class="analytics-cat-name">${escapeHtml(item.label)}</span>
                        <span class="analytics-status-badge ${badgeClass}">${badgeText}</span>
                    </div>
                    <div class="analytics-cat-right">
                        <small>${item.done}/${item.total} · ${formatDurationHours(item.doneMins)}/${formatDurationHours(item.plannedMins)}</small>
                        <strong>${item.pct}%</strong>
                    </div>
                </div>
                <div class="analytics-track">
                    <span style="width: ${item.pct}%"></span>
                </div>
            </div>
        `;
    }).join("");

    // Weekday consistency vertical chart
    elements.analyticsWeekdayChart.innerHTML = report.days.map((day) => `
        <div class="analytics-bar-col" title="${day.name}: ${day.done}/${day.total} blocos (${day.pct}%)">
            <span class="analytics-bar-val">${day.pct}%</span>
            <div class="analytics-bar-track ${barTierClass(day.pct)} ${day.isToday ? "today" : ""}">
                <span style="height: ${day.pct ? Math.max(day.pct, 6) : 3}%"></span>
            </div>
        </div>
    `).join("");

    elements.analyticsWeekdayLabels.innerHTML = report.days.map((day) => `
        <span class="${day.isToday ? "is-today" : ""}">${day.short}</span>
    `).join("");

    if (report.doneBlocks > 0) {
        const bestDay = report.days.slice().sort((a, b) => b.pct - a.pct || b.done - a.done)[0];
        const weakDay = report.days.slice().sort((a, b) => a.pct - b.pct || b.total - a.total)[0];
        elements.analyticsDayInsight.textContent = `Dia mais forte: ${bestDay.name} (${bestDay.pct}% · ${bestDay.done}/${bestDay.total}) · Menor taxa: ${weakDay.name} (${weakDay.pct}% · ${weakDay.done}/${weakDay.total}).`;
    } else {
        elements.analyticsDayInsight.textContent = "Marque os blocos concluídos no Cronograma para acompanhar quais dias da semana você rende melhor.";
    }

    // Weekly evolution bar chart (saved weeks + current week)
    const previousWeeks = weeklyHistory
        .filter((item) => item.weekKey !== report.week.weekKey)
        .slice(0, 7)
        .reverse();

    const series = [
        ...previousWeeks.map((item) => ({
            label: item.shortLabel,
            pct: item.overallPct,
            title: `${item.fullLabel}: ${item.overallPct}% (${item.doneBlocks}/${item.totalBlocks})`,
            isCurrent: false
        })),
        {
            label: "Atual",
            pct: report.pct,
            title: `Semana atual (${report.week.fullLabel}): ${report.pct}% (${report.doneBlocks}/${report.totalBlocks})`,
            isCurrent: true
        }
    ];

    if (previousWeeks.length) {
        const lastSaved = previousWeeks[previousWeeks.length - 1];
        const diff = report.pct - lastSaved.overallPct;
        elements.analyticsTrendBadge.textContent = diff > 0
            ? `+${diff}% vs. semana anterior`
            : diff < 0
                ? `${diff}% vs. semana anterior`
                : "Igual à semana anterior";
    } else {
        elements.analyticsTrendBadge.textContent = "Salve semanas para comparar";
    }

    elements.analyticsHistoryChart.innerHTML = series.map((item) => `
        <div class="analytics-bar-col" title="${escapeHtml(item.title)}">
            <span class="analytics-bar-val">${item.pct}%</span>
            <div class="analytics-bar-track ${barTierClass(item.pct)} ${item.isCurrent ? "today" : ""}">
                <span style="height: ${item.pct ? Math.max(item.pct, 6) : 3}%"></span>
            </div>
        </div>
    `).join("");

    elements.analyticsHistoryLabels.innerHTML = series.map((item) => `
        <span class="${item.isCurrent ? "is-today" : ""}">${escapeHtml(item.label)}</span>
    `).join("");

    // Saved weeks history list
    elements.analyticsHistoryCount.textContent = `${weeklyHistory.length} salva(s)`;
    elements.analyticsHistoryEmpty.hidden = weeklyHistory.length > 0;
    elements.analyticsHistoryList.innerHTML = weeklyHistory.map((item) => {
        const savedDate = new Date(item.savedAt).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
        const catPills = (item.categories || []).map((c) => `<span>${escapeHtml(c.label)}: ${c.pct}%</span>`).join("");
        return `
            <article class="history-card" data-week-id="${escapeHtml(item.id)}">
                <div class="history-card-top">
                    <div>
                        <strong>Semana ${escapeHtml(item.fullLabel)}</strong>
                        <small>${item.doneBlocks}/${item.totalBlocks} blocos · ${formatDurationHours(item.doneMins)} cumpridas · ${item.tasksDone}/${item.tasksTotal} tarefas · salvo em ${savedDate}</small>
                    </div>
                    <div class="history-card-score">
                        <span class="history-pct">${item.overallPct}%</span>
                        <button class="schedule-mini-btn delete" type="button" data-delete-week="${escapeHtml(item.id)}" aria-label="Excluir semana">×</button>
                    </div>
                </div>
                <div class="history-pills">
                    <span>Melhor: ${escapeHtml(item.bestLabel)} (${item.bestPct}%)</span>
                    <span>Atenção: ${escapeHtml(item.weakLabel)} (${item.weakPct}%)</span>
                    ${catPills}
                </div>
            </article>
        `;
    }).join("");

    elements.analyticsHistoryList.querySelectorAll("[data-delete-week]").forEach((btn) => {
        btn.addEventListener("click", () => deleteWeekSnapshot(btn.dataset.deleteWeek));
    });
}

/* =========================================================
   Sincronização na Nuvem (GitHub Gist Privado)
   ========================================================= */
function loadCloudConfig() {
    try {
        const saved = JSON.parse(localStorage.getItem(CLOUD_CONFIG_KEY) || "{}");
        return {
            token: typeof saved.token === "string" ? saved.token.trim() : "",
            gistId: typeof saved.gistId === "string" ? saved.gistId.trim() : "",
            lastSyncAt: saved.lastSyncAt || ""
        };
    } catch {
        return { token: "", gistId: "", lastSyncAt: "" };
    }
}

function saveCloudConfig() {
    localStorage.setItem(CLOUD_CONFIG_KEY, JSON.stringify(cloudConfig));
}

function updateCloudBadge(status = null) {
    if (!elements.cloudStatusPill) return;
    const stateMode = status || (cloudConfig.token ? "connected" : "local");
    elements.cloudStatusPill.classList.remove("connected", "syncing", "error");
    if (stateMode === "syncing") {
        elements.cloudStatusPill.textContent = "Sincronizando";
        elements.cloudStatusPill.classList.add("syncing");
    } else if (stateMode === "connected") {
        elements.cloudStatusPill.textContent = "Nuvem ativa";
        elements.cloudStatusPill.classList.add("connected");
    } else if (stateMode === "error") {
        elements.cloudStatusPill.textContent = "Erro nuvem";
        elements.cloudStatusPill.classList.add("error");
    } else {
        elements.cloudStatusPill.textContent = "Local";
    }
}

function setCloudMessage(message, type = "") {
    if (!elements.cloudMessage) return;
    elements.cloudMessage.textContent = message;
    elements.cloudMessage.dataset.type = type;
}

function refreshCloudModalUI() {
    const connected = Boolean(cloudConfig.token);
    elements.cloudTokenInput.value = cloudConfig.token || "";
    elements.cloudGistIdInput.value = cloudConfig.gistId || "";
    elements.cloudConnectedActions.hidden = !connected;
    elements.cloudConnectSubmit.textContent = connected ? "Salvar e sincronizar" : "Conectar e sincronizar";
    elements.cloudModalStatus.classList.toggle("connected", connected);

    if (connected) {
        const syncTime = cloudConfig.lastSyncAt
            ? new Date(cloudConfig.lastSyncAt).toLocaleString("pt-BR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })
            : "pendente";
        elements.cloudModalStatusTitle.textContent = "Conectado ao GitHub Gist privado";
        elements.cloudModalStatusDesc.textContent = `Gist: ${cloudConfig.gistId || "será criado ao sincronizar"} · Última sincronização: ${syncTime}.`;
    } else {
        elements.cloudModalStatusTitle.textContent = "Modo local";
        elements.cloudModalStatusDesc.textContent = "Conecte um Gist privado do GitHub para salvar suas tarefas, cronograma, desempenho e finanças na nuvem gratuitamente (sem pausa por inatividade).";
    }
}

function openCloudModal() {
    lastFocusedElement = document.activeElement;
    setCloudMessage("");
    elements.cloudTokenInput.type = "password";
    document.getElementById("toggleCloudToken").textContent = "Mostrar";
    refreshCloudModalUI();
    elements.cloudModal.hidden = false;
    document.body.style.overflow = "hidden";
    elements.cloudTokenInput.focus();
}

function closeCloudModal() {
    elements.cloudModal.hidden = true;
    document.body.style.overflow = "";
    lastFocusedElement?.focus();
}

function toggleCloudTokenVisibility() {
    const isPassword = elements.cloudTokenInput.type === "password";
    elements.cloudTokenInput.type = isPassword ? "text" : "password";
    document.getElementById("toggleCloudToken").textContent = isPassword ? "Ocultar" : "Mostrar";
}

async function copyCloudToken() {
    const token = cloudConfig.token || elements.cloudTokenInput.value.trim();
    if (!token) {
        setCloudMessage("Nenhum token configurado para copiar.");
        return;
    }
    try {
        await navigator.clipboard.writeText(token);
        setCloudMessage("Token copiado! Agora cole no celular em 'Sincronizar na nuvem'.", "success");
        showToast("Token copiado para a área de transferência.");
    } catch {
        elements.cloudTokenInput.type = "text";
        elements.cloudTokenInput.focus();
        elements.cloudTokenInput.select();
        setCloudMessage("Selecione e copie o token exibido acima (Ctrl+C).", "success");
    }
}

function flushCloudPushKeepalive() {
    if (!cloudDirty || !cloudConfig.token || !cloudConfig.gistId) return;
    clearTimeout(cloudSyncTimer);
    cloudDirty = false;
    try {
        const content = JSON.stringify(buildDataPayload(), null, 2);
        fetch(`https://api.github.com/gists/${encodeURIComponent(cloudConfig.gistId)}`, {
            method: "PATCH",
            keepalive: true,
            headers: githubHeaders(cloudConfig.token),
            body: JSON.stringify({
                description: CLOUD_GIST_DESCRIPTION,
                files: { [CLOUD_GIST_FILENAME]: { content } }
            })
        }).catch(() => {});
    } catch {
        // Ignore errors on unload
    }
}

function githubHeaders(token) {
    return {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json"
    };
}

function formatCloudError(status, fallback) {
    if (status === 401) return "Token inválido ou expirado. Gere um novo token no GitHub marcando a permissão 'gist'.";
    if (status === 403) return "Token sem permissão de 'gist'. Gere um novo token marcando o escopo 'gist'.";
    if (status === 404) return "Gist não encontrado. Limpe o campo ID do Gist para criar ou localizar automaticamente.";
    return fallback || "Não foi possível conectar com a nuvem. Verifique sua internet.";
}

async function findExistingCloudGist(token) {
    const response = await fetch("https://api.github.com/gists?per_page=100", {
        cache: "no-store",
        headers: githubHeaders(token)
    });
    if (!response.ok) {
        throw new Error(formatCloudError(response.status));
    }
    const gists = await response.json();
    const match = gists.find((gist) => gist.files && gist.files[CLOUD_GIST_FILENAME]);
    return match ? match.id : "";
}

async function fetchRemoteGistPayload(token, gistId) {
    const response = await fetch(`https://api.github.com/gists/${encodeURIComponent(gistId)}`, {
        cache: "no-store",
        headers: githubHeaders(token)
    });
    if (!response.ok) {
        throw new Error(formatCloudError(response.status));
    }
    const gist = await response.json();
    const file = gist.files?.[CLOUD_GIST_FILENAME];
    if (!file) return null;
    if (file.truncated && file.raw_url) {
        const rawResp = await fetch(file.raw_url, { cache: "no-store" });
        if (!rawResp.ok) throw new Error("Falha ao baixar arquivo completo da nuvem.");
        return JSON.parse(await rawResp.text());
    }
    return JSON.parse(file.content || "{}");
}

async function createOrUpdateCloudGist(token, gistId, payload) {
    const content = JSON.stringify(payload, null, 2);
    const body = {
        description: CLOUD_GIST_DESCRIPTION,
        files: { [CLOUD_GIST_FILENAME]: { content } }
    };
    const isUpdate = Boolean(gistId);
    if (!isUpdate) body.public = false;

    const url = isUpdate
        ? `https://api.github.com/gists/${encodeURIComponent(gistId)}`
        : "https://api.github.com/gists";

    const response = await fetch(url, {
        method: isUpdate ? "PATCH" : "POST",
        headers: githubHeaders(token),
        body: JSON.stringify(body)
    });
    if (!response.ok) {
        throw new Error(formatCloudError(response.status));
    }
    const result = await response.json();
    return result.id;
}

function scheduleCloudPush() {
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => {
        pushToCloud({ silent: true });
    }, 600);
}

async function pushToCloud({ silent = false } = {}) {
    if (!cloudConfig.token) return;
    if (cloudSyncInFlight) {
        cloudPendingPush = true;
        return;
    }
    cloudSyncInFlight = true;
    cloudPendingPush = false;
    updateCloudBadge("syncing");
    const snapshotUpdatedAt = getLocalUpdatedAt();
    try {
        if (!cloudConfig.gistId) {
            cloudConfig.gistId = await findExistingCloudGist(cloudConfig.token);
        }
        const payload = buildDataPayload();
        cloudConfig.gistId = await createOrUpdateCloudGist(cloudConfig.token, cloudConfig.gistId, payload);
        cloudConfig.lastSyncAt = new Date().toISOString();
        if (getLocalUpdatedAt() === snapshotUpdatedAt && !cloudPendingPush) {
            cloudDirty = false;
        }
        saveCloudConfig();
        updateCloudBadge("connected");
        updateStorageStatus(false);
        refreshCloudModalUI();
        if (!silent) {
            setCloudMessage("Dados enviados para a nuvem com sucesso.", "success");
            showToast("Dados salvos na nuvem.");
        }
    } catch (error) {
        updateCloudBadge("error");
        if (elements.storageStatus) {
            elements.storageStatus.textContent = "Falha ao salvar na nuvem. Abra 'Sincronizar na nuvem'.";
        }
        if (!silent) {
            setCloudMessage(error.message || "Falha ao enviar para a nuvem.");
            showToast("Erro ao salvar na nuvem.");
        }
    } finally {
        cloudSyncInFlight = false;
        if (cloudPendingPush || cloudDirty) {
            cloudPendingPush = false;
            scheduleCloudPush();
        }
    }
}

async function pullFromCloud({ forceApply = false, silent = false } = {}) {
    if (!cloudConfig.token || cloudSyncInFlight) return;
    cloudSyncInFlight = true;
    updateCloudBadge("syncing");
    try {
        if (!cloudConfig.gistId) {
            cloudConfig.gistId = await findExistingCloudGist(cloudConfig.token);
        }
        if (!cloudConfig.gistId) {
            cloudSyncInFlight = false;
            await pushToCloud({ silent });
            return;
        }
        const remote = await fetchRemoteGistPayload(cloudConfig.token, cloudConfig.gistId);
        const localUpdatedAt = getLocalUpdatedAt();
        const remoteUpdatedAt = remote?.updatedAt || "";

        if (remote && (forceApply || (!cloudDirty && (!localUpdatedAt || remoteUpdatedAt >= localUpdatedAt)))) {
            applyDataPayload(remote, { syncToCloud: false });
            cloudConfig.lastSyncAt = new Date().toISOString();
            saveCloudConfig();
            updateCloudBadge("connected");
            updateStorageStatus(false);
            refreshCloudModalUI();
            if (!silent) {
                setCloudMessage("Dados baixados da nuvem com sucesso.", "success");
                showToast("Dados sincronizados da nuvem.");
            }
        } else {
            cloudSyncInFlight = false;
            await pushToCloud({ silent });
            return;
        }
    } catch (error) {
        updateCloudBadge("error");
        if (!silent) {
            setCloudMessage(error.message || "Falha ao baixar da nuvem.");
            showToast("Erro ao sincronizar da nuvem.");
        }
    } finally {
        cloudSyncInFlight = false;
        if (cloudPendingPush || cloudDirty) {
            cloudPendingPush = false;
            scheduleCloudPush();
        }
    }
}

async function syncCloudNow({ silent = false } = {}) {
    await pullFromCloud({ forceApply: false, silent });
}

async function initializeCloudSync() {
    if (!cloudConfig.token) return;
    if (scheduleUpgradedOnLoad) {
        scheduleUpgradedOnLoad = false;
        markLocalDataChanged(false);
    }
    await pullFromCloud({ forceApply: false, silent: true });
}

async function connectAndSyncCloud(event) {
    event.preventDefault();
    const token = elements.cloudTokenInput.value.trim();
    const manualGistId = elements.cloudGistIdInput.value.trim();
    if (!token) {
        setCloudMessage("Informe seu token do GitHub com permissão 'gist'.");
        return;
    }

    elements.cloudConnectSubmit.disabled = true;
    elements.cloudConnectSubmit.textContent = "Conectando...";
    setCloudMessage("");

    const previousConfig = { ...cloudConfig };
    cloudConfig.token = token;
    cloudConfig.gistId = manualGistId;

    try {
        if (!cloudConfig.gistId) {
            cloudConfig.gistId = await findExistingCloudGist(token);
        }
        if (cloudConfig.gistId) {
            const remote = await fetchRemoteGistPayload(token, cloudConfig.gistId);
            const localUpdatedAt = getLocalUpdatedAt();
            if (remote && (!localUpdatedAt || (remote.updatedAt || "") >= localUpdatedAt)) {
                applyDataPayload(remote, { syncToCloud: false });
            } else {
                await createOrUpdateCloudGist(token, cloudConfig.gistId, buildDataPayload());
            }
        } else {
            cloudConfig.gistId = await createOrUpdateCloudGist(token, "", buildDataPayload());
        }

        cloudConfig.lastSyncAt = new Date().toISOString();
        saveCloudConfig();
        updateCloudBadge("connected");
        updateStorageStatus(false);
        refreshCloudModalUI();
        setCloudMessage("Nuvem conectada e sincronizada! Use o mesmo token no celular.", "success");
        showToast("Nuvem conectada e sincronizada.");
    } catch (error) {
        cloudConfig = previousConfig;
        updateCloudBadge(cloudConfig.token ? "error" : "local");
        setCloudMessage(error.message || "Não foi possível conectar ao GitHub Gist.");
    } finally {
        elements.cloudConnectSubmit.disabled = false;
        elements.cloudConnectSubmit.textContent = cloudConfig.token ? "Salvar e sincronizar" : "Conectar e sincronizar";
    }
}

function disconnectCloud() {
    if (!confirm("Desconectar a sincronização na nuvem neste dispositivo? Seus dados locais continuam salvos.")) return;
    clearTimeout(cloudSyncTimer);
    cloudConfig = { token: "", gistId: "", lastSyncAt: "" };
    localStorage.removeItem(CLOUD_CONFIG_KEY);
    updateCloudBadge("local");
    updateStorageStatus(false);
    refreshCloudModalUI();
    setCloudMessage("Nuvem desconectada neste dispositivo.");
    showToast("Nuvem desconectada.");
}
