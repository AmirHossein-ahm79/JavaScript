'use strict';

const grandparent = document.getElementById('grandparent');
const parent = document.getElementById('parent');
const child = document.getElementById('child');

const captureToggle = document.getElementById('captureToggle');
const stopToggle = document.getElementById('stopToggle');
const clearBtn = document.getElementById('clearBtn');
const logList = document.getElementById('log');

const elements = [
  { name: 'Grandparent', node: grandparent },
  { name: 'Parent', node: parent },
  { name: 'Child', node: child },
];

function addLog(message) {
  const li = document.createElement('li');
  li.textContent = message;
  logList.appendChild(li);
}

function handleClick(event) {
  const currentName = event.currentTarget.id;
  const phase = captureToggle.checked ? 'Capturing' : 'Bubbling';

  addLog(`${currentName.toUpperCase()} triggered (${phase})`);

  // Stop the event from traveling further when enabled on the parent element
  if (stopToggle.checked && currentName === 'parent') {
    event.stopPropagation();
    addLog('--- Propagation stopped at PARENT ---');
  }
}

function bindListeners() {
  const useCapture = captureToggle.checked;

  // Clear previous listeners before re-binding with the new phase
  elements.forEach(({ node }) => {
    node.removeEventListener('click', handleClick, true);
    node.removeEventListener('click', handleClick, false);
    node.addEventListener('click', handleClick, useCapture);
  });
}

// Re-bind listeners whenever the user toggles capturing mode
captureToggle.addEventListener('change', () => {
  logList.innerHTML = '';
  bindListeners();
});

clearBtn.addEventListener('click', () => {
  logList.innerHTML = '';
});

// Initialize with default bubbling phase (false)
bindListeners();