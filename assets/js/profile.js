(function (app) {
  function projectLink(label, value) {
    const link = document.createElement('a');
    link.className = 'portfolio-button';
    link.textContent = label;
    link.href = value;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  function personalize(site, items, sections, portfolio) {
    site.name = portfolio.name;
    site.title = portfolio.name + ' · Dự án cá nhân';
    site.description = portfolio.bio;
    site.avatarAlt = 'Ảnh ' + portfolio.name;
    const about = document.createElement('template');
    about.innerHTML = sections.get('about');
    about.content.querySelector('[data-profile-name]').textContent = portfolio.name;
    about.content.querySelector('[data-profile-bio]').textContent = portfolio.bio;
    about.content.querySelector('.about-photo').alt = site.avatarAlt;
    sections.set('about', about.innerHTML);

    const projects = document.createElement('template');
    projects.innerHTML = sections.get('projects');
    const track = projects.content.querySelector('.project-track');
    portfolio.projects.forEach((project) => {
      const card = document.createElement('article');
      card.className = 'project-card managed-project';
      const category = document.createElement('p');
      category.className = 'project-number';
      category.textContent = project.category;
      const title = document.createElement('h2');
      title.textContent = project.title;
      const description = document.createElement('p');
      description.textContent = project.description;
      const links = document.createElement('div');
      links.className = 'project-links';
      for (const [label, destination] of [['GitHub', project.repo], ['Chạy thử', project.demo]]) {
        if (/^https?:\/\//i.test(destination)) links.append(projectLink(label, destination));
      }
      card.append(category, title, description, links);
      track.append(card);
    });
    sections.set('projects', projects.innerHTML);
    return { site, items, sectionBodies: sections };
  }

  app.personalize = personalize;
})((window.Portfolio ||= {}));
