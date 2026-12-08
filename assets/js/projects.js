const projectList = document.querySelector('[data-projects]');

for (const project of window.siteContent.projects) {
  const row = document.createElement('details');
  row.className = 'project';

  const summary = document.createElement('summary');
  summary.className = 'project-summary';

  const year = document.createElement('span');
  year.className = 'project-year';
  year.textContent = project.year;

  const copy = document.createElement('span');
  copy.className = 'project-copy';
  const title = document.createElement('strong');
  title.textContent = project.title;
  copy.append(title, ` — ${project.summary}`);

  const chevron = document.createElement('span');
  chevron.className = 'project-chevron';
  chevron.setAttribute('aria-hidden', 'true');
  summary.append(year, copy, chevron);

  const content = document.createElement('div');
  content.className = 'project-details';
  const paragraphs = [project.details].flat().filter(Boolean);
  for (const paragraph of paragraphs) {
    const element = document.createElement('p');
    element.textContent = paragraph;
    content.append(element);
  }

  for (const { label, href } of project.links ?? []) {
    const link = document.createElement('a');
    link.href = href;
    link.textContent = label;
    content.append(link);
  }

  row.append(summary, content);
  projectList.append(row);
}
