function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function isDashboardState(value) {
  const record = item => item !== null && typeof item === 'object' && !Array.isArray(item);
  const text = item => typeof item === 'string';
  const optionalText = item => item == null || text(item);
  const optionalNumber = item => item == null || (typeof item === 'number' && Number.isFinite(item));
  const linkedGoal = item => item == null || text(item);
  const validDay = item => typeof item==='string' && /^\d{4}-\d{2}-\d{2}$/.test(item) && Number.isFinite(Date.parse(item+'T00:00:00Z')) && new Date(item+'T00:00:00Z').toISOString().slice(0,10)===item;
  const repeat = item => item===undefined||['none','daily','weekly'].includes(item);

  return record(value)
    && typeof value.energy === 'number' && Number.isFinite(value.energy)
    && Array.isArray(value.goals) && value.goals.every(goal =>
      record(goal) && text(goal.id) && text(goal.name) && text(goal.area)
      && optionalText(goal.description) && optionalNumber(goal.progress) && (goal.period===undefined||['any','daily','weekly','monthly','yearly'].includes(goal.period)) && (goal.due==null||validDay(goal.due)))
    && Array.isArray(value.projects) && value.projects.every(project =>
      record(project) && text(project.id) && text(project.name) && linkedGoal(project.goalId)
      && optionalText(project.description))
    && Array.isArray(value.tasks) && value.tasks.every(task =>
      record(task) && text(task.id) && text(task.name) && linkedGoal(task.goalId)
      && typeof task.done === 'boolean' && optionalNumber(task.time) && optionalText(task.date) && repeat(task.repeat) && optionalText(task.seriesId))
    && Array.isArray(value.events) && value.events.every(event =>
      record(event) && text(event.id) && text(event.title) && text(event.date) && optionalText(event.time) && repeat(event.repeat))
    && Array.isArray(value.history)
    && (value.setupComplete === undefined || typeof value.setupComplete === "boolean")
    && (value.planningPreferences === undefined || (record(value.planningPreferences) && Number.isInteger(value.planningPreferences.minutes) && value.planningPreferences.minutes >= 0 && value.planningPreferences.minutes <= 480 && typeof value.planningPreferences.finish === "string" && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value.planningPreferences.finish)))
    && (value.locationPreference === undefined || (record(value.locationPreference) && text(value.locationPreference.city) && value.locationPreference.city.length <= 100 && ['F','C'].includes(value.locationPreference.unit)))
    && (value.profileName === undefined || (text(value.profileName) && value.profileName.trim().length > 0 && value.profileName.length <= 60))
    && (value.categories === undefined || (Array.isArray(value.categories) && value.categories.every(c => record(c) && text(c.key) && text(c.label) && text(c.color) && /^#[0-9a-fA-F]{6}$/.test(c.color)) && new Set(value.categories.map(c=>c.key)).size === value.categories.length && value.categories.some(c=>c.key==='uncategorized')))
    && (value.inbox === undefined || (Array.isArray(value.inbox) && value.inbox.every(item =>
      record(item) && text(item.id) && text(item.text) && item.text.length <= 500 && text(item.createdOn))))
    && (value.energyLog === undefined || (record(value.energyLog) && Object.entries(value.energyLog).every(([day,energy]) =>
      /^\d{4}-\d{2}-\d{2}$/.test(day) && Number.isInteger(energy) && energy >= 1 && energy <= 10)))
    && value.tasks.every(task => optionalText(task.completedOn))
    && (value.habits === undefined || (Array.isArray(value.habits) && value.habits.every(h =>
      record(h) && text(h.id) && text(h.name) && h.name.length <= 120 && Array.isArray(h.days)
      && h.days.every(day => text(day) && /^\d{4}-\d{2}-\d{2}$/.test(day)) && new Set(h.days).size === h.days.length)));
}
