export function scheduleTaskReminders({ tasks, onNotify }) {
  // Best-effort reminders for dueDate that comes from <input type="date">
  // dueDate treated as whole day (no exact seconds).

  const now = new Date();
  const todayStart = new Date(now);
  todayStart.setHours(0, 0, 0, 0);

  const dueToday = tasks.filter((t) => {
    if (!t?.dueDate) return false;
    const due = new Date(t.dueDate);
    due.setHours(0, 0, 0, 0);
    return due >= todayStart && due < addDays(todayStart, 1) && t.status !== 'Done';
  });

  if (dueToday.length === 0) return { timers: [] };

  const timers = [];

  const warnAfterMs = 5500; // ~5-6 seconds after page load

  dueToday.forEach((task) => {
    timers.push(
      setTimeout(() => {
        onNotify?.({
          type: 'warning',
          title: 'Task due soon',
          body: `"${task.title}" is due today. Start it now!`,
          task,
        });
      }, warnAfterMs)
    );

    const endOfToday = new Date(todayStart);
    endOfToday.setHours(23, 59, 59, 999);
    const msUntilEnd = endOfToday.getTime() - Date.now();

    timers.push(
      setTimeout(() => {
        onNotify?.({
          type: 'overdue',
          title: 'Task overdue',
          body: `"${task.title}" was due today and is still not completed.`,
          task,
        });
      }, Math.max(0, msUntilEnd))
    );
  });

  return { timers };
}

function addDays(d, days) {
  const x = new Date(d);
  x.setDate(x.getDate() + days);
  return x;
}


