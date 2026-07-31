(function () {
  "use strict";

  const STORAGE_KEY = "job-tracker-v1";
  const NOTES_MAX_LENGTH = 500;
  const URL_QUERY_MESSAGE = "Query details after ? are removed before saving the URL.";
  const MESSAGE_TIMEOUT = 5000;
  const STATUSES = [
    "Interested",
    "Applied",
    "Follow Up",
    "Interview",
    "Offer",
    "Rejected",
    "Withdrawn",
    "Archived",
  ];

  const state = {
    jobs: [],
    search: "",
    statusFilter: "",
    sortKey: "",
    sortDirection: "asc",
    editingId: null,
  };

  const elements = {};
  let messageTimer = 0;

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }

    return `job_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  }

  function loadData() {
    const stored = window.localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return;
    }

    try {
      const parsed = JSON.parse(stored);
      state.jobs = Array.isArray(parsed.jobs) ? parsed.jobs : [];
    } catch (error) {
      console.error("Unable to load saved job tracker data.", error);
      state.jobs = [];
    }
  }

  function saveData() {
    const data = {
      version: 1,
      jobs: state.jobs,
    };

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function getCurrentTimestamp() {
    return new Date().toISOString();
  }

  function getTodayDateInputValue() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  function truncateUrlQuery(value) {
    const queryIndex = value.indexOf("?");

    if (queryIndex === -1) {
      return {
        value,
        changed: false,
      };
    }

    return {
      value: value.slice(0, queryIndex),
      changed: true,
    };
  }

  function truncateText(value, maxLength) {
    return value.toString().trim().slice(0, maxLength);
  }

  function normalizeDate(value) {
    const text = value.toString().trim();

    return /^\d{4}-\d{2}-\d{2}$/.test(text) ? text : "";
  }

  function normalizeImportedJob(job) {
    if (!job || typeof job !== "object") {
      return null;
    }

    const now = getCurrentTimestamp();
    const url = truncateUrlQuery(truncateText(job.url || "", 500)).value;
    const status = STATUSES.includes(job.status) ? job.status : "Applied";

    return {
      id: job.id ? truncateText(job.id, 100) : createId(),
      company: truncateText(job.company || "", 120),
      role: truncateText(job.role || "", 140),
      url,
      status,
      dateApplied: normalizeDate(job.dateApplied || ""),
      nextActionDate: normalizeDate(job.nextActionDate || ""),
      notes: truncateText(job.notes || "", NOTES_MAX_LENGTH),
      createdAt: job.createdAt ? truncateText(job.createdAt, 40) : now,
      updatedAt: job.updatedAt ? truncateText(job.updatedAt, 40) : now,
    };
  }

  function getExportData() {
    return {
      version: 1,
      exportedAt: getCurrentTimestamp(),
      jobs: state.jobs,
    };
  }

  function getBackupFileName() {
    return `job-tracker-backup-${getTodayDateInputValue()}.json`;
  }

  function showDataMessage(message) {
    window.clearTimeout(messageTimer);
    elements.dataMessage.textContent = message;

    if (message) {
      messageTimer = window.setTimeout(function () {
        elements.dataMessage.textContent = "";
      }, MESSAGE_TIMEOUT);
    }
  }

  function updateNotesCount() {
    const remaining = NOTES_MAX_LENGTH - elements.notes.value.length;
    elements.notesCount.textContent = `${remaining} characters remaining`;
  }

  function showUrlMessage(message) {
    elements.urlMessage.textContent = message;
  }

  function validateAndCleanUrl() {
    const cleaned = truncateUrlQuery(elements.url.value);

    if (!cleaned.changed) {
      elements.url.setCustomValidity("");
      showUrlMessage("");
      return;
    }

    elements.url.value = cleaned.value;
    elements.url.setCustomValidity(URL_QUERY_MESSAGE);
    showUrlMessage(URL_QUERY_MESSAGE);
    elements.url.reportValidity();

    window.setTimeout(function () {
      elements.url.setCustomValidity("");
    }, 0);
  }

  function getFilteredJobs() {
    const search = state.search.trim().toLowerCase();

    const filteredJobs = state.jobs.filter(function (job) {
      const matchesStatus = !state.statusFilter || job.status === state.statusFilter;
      const searchable = [
        job.company,
        job.role,
        job.url,
        job.status,
        job.dateApplied,
        job.nextActionDate,
        job.notes,
      ]
        .join(" ")
        .toLowerCase();

      return matchesStatus && (!search || searchable.includes(search));
    });

    return sortJobs(filteredJobs);
  }

  function normalizeSortValue(job, key) {
    const value = job[key] || "";

    if (key === "dateApplied" || key === "nextActionDate") {
      return value;
    }

    return value.toString().toLowerCase();
  }

  function sortJobs(jobs) {
    if (!state.sortKey) {
      return jobs;
    }

    return jobs.slice().sort(function (first, second) {
      const firstValue = normalizeSortValue(first, state.sortKey);
      const secondValue = normalizeSortValue(second, state.sortKey);

      if (!firstValue && secondValue) {
        return 1;
      }

      if (firstValue && !secondValue) {
        return -1;
      }

      if (firstValue < secondValue) {
        return state.sortDirection === "asc" ? -1 : 1;
      }

      if (firstValue > secondValue) {
        return state.sortDirection === "asc" ? 1 : -1;
      }

      return 0;
    });
  }

  function formatDate(value) {
    if (!value) {
      return "";
    }

    const parts = value.split("-");

    if (parts.length === 3) {
      const year = parts[0];
      const month = parts[1];
      const day = parts[2];

      return `${month}/${day}/${year}`;
    }

    return value;
  }

  function setText(parent, selector, text) {
    const element = parent.querySelector(selector);

    if (element) {
      element.textContent = text || "";
    }
  }

  function createCell(text, className) {
    const cell = document.createElement("td");

    if (className) {
      cell.className = className;
    }

    cell.textContent = text || "";
    return cell;
  }

  function createCompanyCell(job) {
    const cell = document.createElement("td");

    if (!job.url) {
      cell.textContent = job.company || "";
      return cell;
    }

    const link = document.createElement("a");
    link.href = job.url;
    link.textContent = job.company || job.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    cell.append(link);

    return cell;
  }

  function createJobRow(job) {
    const row = document.createElement("tr");
    const statusCell = document.createElement("td");
    const actionsCell = document.createElement("td");
    const actions = document.createElement("div");
    const editButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    statusCell.innerHTML = "";
    const status = document.createElement("span");
    status.className = "status-pill";
    status.textContent = job.status || "";
    statusCell.append(status);

    actions.className = "row-actions";
    editButton.type = "button";
    editButton.className = "icon-action icon-edit";
    editButton.setAttribute("aria-label", `Edit ${job.company} - ${job.role}`);
    editButton.title = "Edit";
    editButton.dataset.action = "edit";
    editButton.dataset.id = job.id;
    deleteButton.type = "button";
    deleteButton.className = "icon-action icon-delete";
    deleteButton.setAttribute("aria-label", `Delete ${job.company} - ${job.role}`);
    deleteButton.title = "Delete";
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.id = job.id;
    actions.append(editButton, deleteButton);
    actionsCell.append(actions);

    row.append(
      createCompanyCell(job),
      createCell(job.role),
      statusCell,
      createCell(formatDate(job.dateApplied), "optional-md cell-muted"),
      createCell(formatDate(job.nextActionDate), "optional-sm cell-muted"),
      actionsCell
    );

    return row;
  }

  function render() {
    const filteredJobs = getFilteredJobs();

    if (!elements.list || !elements.emptyState || !elements.jobCount) {
      return;
    }

    updateSortHeaders();
    elements.list.replaceChildren();
    filteredJobs.forEach(function (job) {
      elements.list.append(createJobRow(job));
    });

    if (state.jobs.length === 0) {
      elements.emptyState.textContent = "No applications have been added yet.";
      elements.emptyState.hidden = false;
    } else {
      elements.emptyState.textContent = "No applications match the current filters.";
      elements.emptyState.hidden = filteredJobs.length > 0;
    }

    elements.jobCount.textContent = `${filteredJobs.length} of ${state.jobs.length} applications`;
  }

  function updateSortHeaders() {
    elements.sortButtons.forEach(function (button) {
      const header = button.closest("th");
      const isActive = button.dataset.sortKey === state.sortKey;

      if (header) {
        header.setAttribute("aria-sort", isActive ? state.sortDirection === "asc" ? "ascending" : "descending" : "none");
      }

      button.dataset.sortDirection = isActive ? state.sortDirection : "";
    });
  }

  function openShelf() {
    elements.shelf.classList.add("is-open");
  }

  function closeShelf() {
    elements.shelf.classList.remove("is-open");
  }

  function resetForm() {
    state.editingId = null;
    elements.form.reset();
    elements.jobId.value = "";
    elements.status.value = "Applied";
    elements.dateApplied.value = getTodayDateInputValue();
    elements.url.setCustomValidity("");
    showUrlMessage("");
    updateNotesCount();
    setText(document, "#form-heading", "Add Application");
  }

  function fillForm(job) {
    state.editingId = job.id;
    elements.jobId.value = job.id;
    elements.company.value = job.company || "";
    elements.role.value = job.role || "";
    elements.url.value = job.url || "";
    elements.status.value = STATUSES.includes(job.status) ? job.status : "Applied";
    elements.dateApplied.value = job.dateApplied || "";
    elements.nextActionDate.value = job.nextActionDate || "";
    elements.notes.value = job.notes || "";
    showUrlMessage("");
    updateNotesCount();
    setText(document, "#form-heading", "Edit Application");
    openShelf();
  }

  function getFormData() {
    const cleanedUrl = truncateUrlQuery(elements.url.value.trim()).value;

    return {
      company: elements.company.value.trim(),
      role: elements.role.value.trim(),
      url: cleanedUrl,
      status: elements.status.value,
      dateApplied: elements.dateApplied.value,
      nextActionDate: elements.nextActionDate.value,
      notes: elements.notes.value.trim(),
    };
  }

  function saveJob(event) {
    event.preventDefault();

    const now = getCurrentTimestamp();
    const formData = getFormData();

    if (state.editingId) {
      state.jobs = state.jobs.map(function (job) {
        if (job.id !== state.editingId) {
          return job;
        }

        return {
          ...job,
          ...formData,
          updatedAt: now,
        };
      });
    } else {
      state.jobs.push({
        id: createId(),
        ...formData,
        createdAt: now,
        updatedAt: now,
      });
    }

    saveData();
    resetForm();
    closeShelf();
    render();
  }

  function exportData() {
    const json = JSON.stringify(getExportData(), null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = getBackupFileName();
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showDataMessage("Exported JSON backup.");
  }

  function parseImportedData(text) {
    const parsed = JSON.parse(text);
    const jobs = Array.isArray(parsed) ? parsed : parsed.jobs;
    const ids = new Set();

    if (!Array.isArray(jobs)) {
      throw new Error("The selected file does not contain a jobs array.");
    }

    return jobs
      .map(normalizeImportedJob)
      .filter(function (job) {
        return job && job.company && job.role && job.dateApplied;
      })
      .map(function (job) {
        if (ids.has(job.id)) {
          job.id = createId();
        }

        ids.add(job.id);
        return job;
      });
  }

  function importData(file) {
    const reader = new FileReader();

    reader.addEventListener("load", function () {
      try {
        const importedJobs = parseImportedData((reader.result || "").toString());

        if (importedJobs.length === 0) {
          showDataMessage("Import failed. No valid applications were found.");
          return;
        }

        if (!window.confirm(`Import ${importedJobs.length} applications and replace the current list?`)) {
          showDataMessage("Import canceled.");
          return;
        }

        state.jobs = importedJobs;
        state.search = "";
        state.statusFilter = "";
        state.sortKey = "";
        state.sortDirection = "asc";
        elements.search.value = "";
        elements.statusFilter.value = "";
        saveData();
        resetForm();
        closeShelf();
        render();
        showDataMessage(`Imported ${importedJobs.length} applications.`);
      } catch (error) {
        console.error("Unable to import job tracker data.", error);
        showDataMessage("Import failed. Select a valid job tracker JSON file.");
      } finally {
        elements.importFile.value = "";
      }
    });

    reader.addEventListener("error", function () {
      showDataMessage("Import failed. The selected file could not be read.");
      elements.importFile.value = "";
    });

    reader.readAsText(file);
  }

  function deleteJob(id) {
    const job = state.jobs.find(function (item) {
      return item.id === id;
    });

    if (!job || !window.confirm(`Delete ${job.company} - ${job.role}?`)) {
      return;
    }

    state.jobs = state.jobs.filter(function (item) {
      return item.id !== id;
    });
    saveData();
    render();
  }

  function handleListClick(event) {
    const button = event.target.closest("button[data-action]");

    if (!button) {
      return;
    }

    const job = state.jobs.find(function (item) {
      return item.id === button.dataset.id;
    });

    if (button.dataset.action === "edit" && job) {
      fillForm(job);
    }

    if (button.dataset.action === "delete") {
      deleteJob(button.dataset.id);
    }
  }

  function sortByColumn(key) {
    if (state.sortKey === key) {
      state.sortDirection = state.sortDirection === "asc" ? "desc" : "asc";
    } else {
      state.sortKey = key;
      state.sortDirection = "asc";
    }

    render();
  }

  function cacheElements() {
    elements.shelf = document.querySelector("#job-shelf");
    elements.closeShelf = document.querySelector("#close-shelf");
    elements.form = document.querySelector("#job-form");
    elements.jobId = document.querySelector("#job-id");
    elements.company = document.querySelector("#company");
    elements.role = document.querySelector("#role");
    elements.url = document.querySelector("#url");
    elements.status = document.querySelector("#status");
    elements.dateApplied = document.querySelector("#date-applied");
    elements.nextActionDate = document.querySelector("#next-action-date");
    elements.notes = document.querySelector("#notes");
    elements.notesCount = document.querySelector("#notes-count");
    elements.urlMessage = document.querySelector("#url-message");
    elements.resetForm = document.querySelector("#reset-form");
    elements.newJob = document.querySelector("#new-job");
    elements.exportData = document.querySelector("#export-data");
    elements.importData = document.querySelector("#import-data");
    elements.importFile = document.querySelector("#import-file");
    elements.search = document.querySelector("#search");
    elements.statusFilter = document.querySelector("#status-filter");
    elements.list = document.querySelector("#job-list");
    elements.sortButtons = document.querySelectorAll("[data-sort-key]");
    elements.emptyState = document.querySelector("#empty-state");
    elements.jobCount = document.querySelector("#job-count");
    elements.dataMessage = document.querySelector("#data-message");
  }

  function bindEvents() {
    elements.form.addEventListener("submit", saveJob);
    elements.resetForm.addEventListener("click", resetForm);
    elements.newJob.addEventListener("click", function () {
      resetForm();
      openShelf();
    });
    elements.exportData.addEventListener("click", exportData);
    elements.importData.addEventListener("click", function () {
      elements.importFile.click();
    });
    elements.importFile.addEventListener("change", function (event) {
      const file = event.target.files[0];

      if (file) {
        importData(file);
      }
    });
    elements.closeShelf.addEventListener("click", closeShelf);
    elements.url.addEventListener("input", validateAndCleanUrl);
    elements.url.addEventListener("blur", validateAndCleanUrl);
    elements.notes.addEventListener("input", updateNotesCount);
    elements.search.addEventListener("input", function (event) {
      state.search = event.target.value;
      render();
    });
    elements.statusFilter.addEventListener("change", function (event) {
      state.statusFilter = event.target.value;
      render();
    });
    elements.sortButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        sortByColumn(button.dataset.sortKey);
      });
    });
    elements.list.addEventListener("click", handleListClick);
  }

  cacheElements();
  loadData();
  bindEvents();
  resetForm();
  render();

  window.jobTracker = {
    createId,
    loadData,
    saveData,
    state,
  };
})();
