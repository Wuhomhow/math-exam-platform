function showToast(message, type = 'info', options = {}) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const { actionText = '', onAction = null, duration = actionText ? 4800 : 2600 } = options || {};

  // Limit max simultaneous toasts to 3 so screen stays clean
  while (container.children.length >= 3) {
    container.firstElementChild.remove();
  }

  const toast = document.createElement('div');
  toast.className = 'apple-toast pointer-events-auto flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs font-medium text-white shadow-xl transition-all duration-300 transform translate-y-2 opacity-0';

  const iconColor =
    type === 'success' ? '#30D158' :
    type === 'warn' ? '#FF9F0A' :
    type === 'error' ? '#FF453A' : '#64D2FF';

  const iconSvg =
    type === 'success'
      ? `<svg class="w-4 h-4 shrink-0" style="color:${iconColor}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M5 13l4 4L19 7"></path></svg>`
      : type === 'warn' || type === 'error'
      ? `<svg class="w-4 h-4 shrink-0" style="color:${iconColor}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3.75m0 3.75h.008v.008H12v-.008zM21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`
      : `<svg class="w-4 h-4 shrink-0" style="color:${iconColor}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`;

  const msgSpan = document.createElement('span');
  msgSpan.className = 'leading-snug';
  msgSpan.textContent = String(message || '');

  toast.innerHTML = iconSvg;
  toast.appendChild(msgSpan);

  let dismissed = false;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    toast.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => toast.remove(), 260);
  };

  if (actionText && typeof onAction === 'function') {
    const actionBtn = document.createElement('button');
    actionBtn.type = 'button';
    actionBtn.className = 'ml-1 px-2.5 py-0.5 rounded-full bg-white/15 hover:bg-white/25 text-[#64D2FF] font-semibold text-xs transition whitespace-nowrap';
    actionBtn.textContent = actionText;
    actionBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      try {
        onAction();
      } finally {
        dismiss();
      }
    });
    toast.appendChild(actionBtn);
  }

  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.remove('opacity-0', 'translate-y-2');
  });

  setTimeout(dismiss, duration);
}
