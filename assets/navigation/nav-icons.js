(function () {
  document.querySelectorAll('.iw-options button[data-option-text]').forEach((button) => {
    if (button.querySelector('.iw-option-label')) return;
    const label = document.createElement('span');
    label.className = 'iw-option-label';
    label.textContent = button.dataset.optionText;
    button.append(label);
  });

  document.querySelectorAll('.iw-relax-mode-switch button[data-relax-mode]').forEach((button) => {
    if (button.querySelector('.iw-mode-label')) return;
    const label = document.createElement('span');
    label.className = 'iw-mode-label';
    label.textContent = button.dataset.relaxMode === 'breathe' ? 'Breathe' : 'Meditate';
    button.append(label);
  });

  const breathing = document.querySelector('#iw-breathing');
  [['breath-label-inhale', 'Inhale'], ['breath-label-exhale', 'Exhale']].forEach(([id, value]) => {
    const group = breathing?.querySelector(`#${id}`);
    if (!group) return;
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', '38');
    text.setAttribute('y', '18');
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('font-size', '20');
    text.setAttribute('font-weight', '500');
    text.setAttribute('fill', '#805FE3');
    text.textContent = value;
    group.replaceChildren(text);
  });
  [['breath-start-art', 'Start'], ['breath-end-art', 'End']].forEach(([id, value]) => {
    const group = breathing?.querySelector(`#${id}`);
    if (!group) return;
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', '94');
    text.setAttribute('y', '16.5');
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('dominant-baseline', 'middle');
    text.setAttribute('font-size', '15');
    text.setAttribute('font-weight', '500');
    text.setAttribute('fill', '#272727');
    text.textContent = value;
    group.replaceChildren(text);
  });

  document.querySelectorAll('.iw-composer').forEach((composer) => {
    if (composer.querySelector('.iw-inline-action')) return;
    const actions = [
      ['plus', 'Add a photo', '.iw-quick-actions [data-quick-action="post"]'],
      ['feeling', 'Choose a feeling', '.iw-quick-actions [data-quick-action="feeling"]']
    ];
    actions.forEach(([name, label, targetSelector]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `iw-inline-action iw-inline-action-${name}`;
      button.setAttribute('aria-label', label);
      button.addEventListener('pointerdown', (event) => event.stopPropagation());
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        document.querySelector(targetSelector)?.click();
      });
      composer.append(button);
    });
  });

  document.querySelectorAll('nav.iw-glass-nav').forEach((nav) => {
    const scene = nav.querySelector('.iw-nav-lens-scene');
    if (!scene) return;
    scene.setAttribute('viewBox', '0 0 374 70');
    scene.replaceChildren();
    nav.querySelectorAll(':scope > button[data-tab] .iw-nav-art').forEach((art) => {
      Array.from(art.children).forEach((node) => {
        if (node.tagName.toLowerCase() !== 'defs') scene.append(node.cloneNode(true));
      });
    });
  });
})();
