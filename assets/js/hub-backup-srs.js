/* Mayat Study Hub v35.0 — Modular Full-State Backup/Restore & Standard SM-2 Spaced Repetition Engine */
(function () {
  'use strict';

  const EXCLUDED_KEYS = new Set(['mayat_rtpt_keys_v1', 'mayat_fcpaed_supa_cfg_v9']);

  function snapshotModuleStorage() {
    const out = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('mayat_') && !EXCLUDED_KEYS.has(k)) {
          out[k] = localStorage.getItem(k);
        }
      }
    } catch (_) {}
    return out;
  }

  function restoreModuleStorage(map) {
    if (!map || typeof map !== 'object') return 0;
    let count = 0;
    Object.entries(map).forEach(([k, v]) => {
      if (k.startsWith('mayat_') && !EXCLUDED_KEYS.has(k) && typeof v === 'string') {
        try {
          localStorage.setItem(k, v);
          count++;
        } catch (_) {}
      }
    });
    return count;
  }

  // Standard SM-2 algorithm with lapse ease penalty and safe interval floor
  function computeSm2(prevRecord, rating) {
    const prev = prevRecord || { interval: 0, ease: 2.5, reps: 0 };
    let interval = 1;
    let ease = Number.isFinite(prev.ease) ? prev.ease : 2.5;
    let reps = Number.isFinite(prev.reps) ? prev.reps : 0;
    let status = 'known';
    const baseInt = Math.max(1, prev.interval || 1);

    if (rating === 1) {
      interval = 0;
      reps = 0;
      ease = Math.max(1.3, +(ease - 0.2).toFixed(2));
      status = 'revise';
    } else if (rating === 2) {
      interval = reps === 0 ? 1 : Math.max(1, Math.round(baseInt * 1.2));
      reps++;
      ease = Math.max(1.3, +(ease - 0.15).toFixed(2));
      status = 'revise';
    } else if (rating === 3) {
      interval = reps === 0 ? 1 : (reps === 1 ? 6 : Math.round(baseInt * ease));
      reps++;
      status = 'known';
    } else {
      interval = reps === 0 ? 4 : Math.round(baseInt * ease * 1.3);
      reps++;
      ease = +(ease + 0.15).toFixed(2);
      status = 'known';
    }

    return { interval, ease, reps, status, dueAt: Date.now() + interval * 86400000 };
  }

  window.HUB_BACKUP_SRS = {
    snapshotModuleStorage,
    restoreModuleStorage,
    computeSm2
  };
})();
