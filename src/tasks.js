const tasks = [
  { id: 'T1', title: 'Gửi báo cáo tuần', due: '2026-12-06', done: false },
  { id: 'T2', title: 'Họp nhóm', due: '2026-12-07', done: false },
  { id: 'T3', title: 'Duyệt giao diện', due: '2026-12-06', done: true },
];
function markDone(list, id) {
  return list.map(t => (t.id === id ? { ...t, done: true } : t));
}
function isValidDateString(value) {
  if (typeof value !== 'string') return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1 || month < 1 || month > 12 || day < 1) return false;
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCFullYear(year);
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}
function nextTaskId(list) {
  let maxNumber = 0;
  for (const task of list) {
    if (task && typeof task.id === 'string') {
      const match = /^T(\d+)$/.exec(task.id);
      if (match) {
        const num = Number(match[1]);
        if (num > maxNumber) maxNumber = num;
      }
    }
  }
  return `T${maxNumber + 1}`;
}
function addTask(list, title, due) {
  const trimmedTitle = typeof title === 'string' ? title.trim() : '';
  if (trimmedTitle.length === 0) {
    throw new Error('Tiêu đề phải là chuỗi khác rỗng');
  }
  if (trimmedTitle.length > 60) {
    throw new Error('Tiêu đề tối đa 60 ký tự');
  }
  if (due !== null && !isValidDateString(due)) {
    throw new Error('Hạn phải là null hoặc ngày có thật dạng YYYY-MM-DD');
  }
  const newTask = {
    id: nextTaskId(list),
    title: trimmedTitle,
    due,
    done: false,
  };
  return [...list, newTask];
}
module.exports = { tasks, markDone, addTask };
