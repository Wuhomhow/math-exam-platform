/* Shared outside-click and Escape behavior for lightweight popovers. */
(function (global) {
  const controllers = new Set();
  const byTrigger = new WeakMap();
  let globalEventsBound = false;

  function prune() {
    for (const item of controllers) {
      if (!item.trigger.isConnected || !item.panel.isConnected) controllers.delete(item);
    }
  }

  function closeAll(except = null) {
    prune();
    for (const item of controllers) if (item !== except) item.close();
  }

  function bind(trigger, panel, callbacks = {}) {
    if (!trigger || !panel) return null;
    const previous = byTrigger.get(trigger);
    if (previous && previous.panel === panel) return previous;
    trigger.setAttribute('aria-controls', panel.id || '');
    trigger.setAttribute('aria-haspopup', 'true');
    const controller = {
      trigger,
      panel,
      open() {
        closeAll(controller);
        panel.classList.remove('hidden');
        trigger.setAttribute('aria-expanded', 'true');
        callbacks.onOpen?.();
      },
      close() {
        const wasOpen = !panel.classList.contains('hidden');
        panel.classList.add('hidden');
        trigger.setAttribute('aria-expanded', 'false');
        if (wasOpen) callbacks.onClose?.();
      },
      toggle(event) {
        event?.stopPropagation();
        if (panel.classList.contains('hidden')) this.open();
        else this.close();
      }
    };
    byTrigger.set(trigger, controller);
    controllers.add(controller);
    trigger.addEventListener('click', event => controller.toggle(event));
    panel.addEventListener('click', event => event.stopPropagation());

    if (!globalEventsBound) {
      globalEventsBound = true;
      document.addEventListener('click', () => closeAll());
      document.addEventListener('keydown', event => {
        if (event.key !== 'Escape') return;
        let restore = null;
        for (const item of controllers) {
          if (!item.panel.classList.contains('hidden')) restore = item.trigger;
        }
        closeAll();
        restore?.focus();
      });
    }
    if (!panel.classList.contains('hidden')) trigger.setAttribute('aria-expanded', 'true');
    return controller;
  }

  global.TidianPopover = { bind, closeAll };
})(window);
