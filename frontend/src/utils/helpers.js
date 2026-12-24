export const scrollToSection = (sectionId) => {
  const cleanId = sectionId.replace(/^#/, '');
  const target = document.getElementById(cleanId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

export const formatClassNames = (...classes) => classes.filter(Boolean).join(' ');
