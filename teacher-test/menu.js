'use strict';

(() => {
  const routes = window.ANGOLAPP_TEACHER_TEST;
  if (!routes) return;
  document.getElementById('exam-start')?.setAttribute('href', routes.student);
  document.getElementById('exam-teacher')?.setAttribute('href', routes.teacher);
})();
