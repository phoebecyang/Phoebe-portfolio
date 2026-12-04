const controls = document.querySelector('.dashboard-controls');
const buttons = Array.from(controls.querySelectorAll('button'));
const panels = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));

function showView(selected) {
  buttons.forEach((button, index) => {
    const active = button === selected;
    button.setAttribute('aria-pressed', active);
    panels[index].hidden = !active;
  });
}

for (const button of buttons) {
  button.addEventListener('click', () => showView(button));
}
showView(buttons[0]);
controls.hidden = false;
