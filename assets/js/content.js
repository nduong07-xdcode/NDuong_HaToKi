(function (app) {
  function createContentWidgets({ popupDetail, reducedMotion, profile }) {
    function projectMetrics(track) {
      const card = track.querySelector('.project-card');
      const step =
        card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
      const visible = Math.max(
        1,
        Math.floor((track.clientWidth + 1) / step) + (track.clientWidth >= step * 2 ? 1 : 0)
      );
      return { step, visible, first: Math.round(track.scrollLeft / step) };
    }
    function updateProjectCounter(track) {
      const { first, visible } = projectMetrics(track);
      const numbers = Array.from(
        { length: Math.min(visible, track.querySelectorAll('.project-card').length - first) },
        (_, index) => String(first + index + 1).padStart(2, '0')
      );
      popupDetail.querySelector('.project-counter').textContent =
        `${numbers.join(' · ')} / ${String(track.querySelectorAll('.project-card').length).padStart(2, '0')}`;
    }
    function moveProjects(direction) {
      const track = popupDetail.querySelector('.project-track');
      const { first, step, visible } = projectMetrics(track);
      const last = Math.max(0, track.querySelectorAll('.project-card').length - visible);
      const next = direction > 0 ? (first >= last ? 0 : first + 1) : first <= 0 ? last : first - 1;
      track.scrollTo({ left: next * step, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
    }
    function updateProfileStats() {
      const startYear = profile?.careerStartYear;
      const experience = Number.isInteger(startYear)
        ? `${Math.max(0, new Date().getFullYear() - startYear)}+`
        : '—';
      popupDetail.querySelectorAll('[data-profile-stat="experience"]').forEach((element) => {
        element.textContent = experience;
      });
    }

    function initializeSectionContent() {
      if (popupDetail.querySelector('[data-profile-stat]')) updateProfileStats();
      const track = popupDetail.querySelector('.project-track');
      if (track) {
        track.addEventListener('scroll', () => updateProjectCounter(track), { passive: true });
        track.addEventListener('keydown', (event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            moveProjects(event.key === 'ArrowLeft' ? -1 : 1);
          }
        });
      }
    }
    popupDetail.addEventListener('click', (event) => {
      const projectControl = event.target.closest('[data-project-step]');
      if (projectControl) moveProjects(Number(projectControl.dataset.projectStep));
    });
    popupDetail.addEventListener('submit', (event) => {
      if (!event.target.matches('.contact-form')) return;
      event.preventDefault();
      const form = event.target;
      const name = new FormData(form).get('name').trim();
      form.querySelector('.form-status').textContent =
        `Thanks, ${name}! Your demo message has been received on this page. No email has been sent.`;
      form.reset();
    });

    return { initialize: initializeSectionContent, updateProjectCounter };
  }

  Object.assign(app, { createContentWidgets });
})((window.Portfolio ||= {}));
