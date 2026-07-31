(function () {
  "use strict";

  const STORAGE_KEY = "job-tracker-v1";

  const state = {
    jobs: [],
  };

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

  function render() {
    const list = document.querySelector("#job-list");
    const emptyState = document.querySelector("#empty-state");

    if (!list || !emptyState) {
      return;
    }

    list.replaceChildren();
    emptyState.hidden = state.jobs.length > 0;
  }

  loadData();
  render();

  window.jobTracker = {
    createId,
    loadData,
    saveData,
    state,
  };
})();
