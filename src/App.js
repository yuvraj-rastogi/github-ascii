import { DEFAULT_CUSTOMIZATION } from './features/customization/presets.js';
import { loadState, saveState, cloneState } from './features/customization/storage.js';
import { svgService } from './services/svg-service.js';
import { Header } from './components/Layout/Header.js';
import { Shell } from './components/Layout/Shell.js';
import { SvgPreview } from './components/Preview/SvgPreview.js';
import { ExportBar } from './components/Preview/ExportBar.js';
import { ControlsPanel } from './components/Controls/ControlsPanel.js';
import { TemplatesPanel } from './components/Controls/TemplatesPanel.js';
import { el } from './utils/dom.js';

const TYPING_IDLE_MS = 600;
const IMMEDIATE_KEYS = new Set(['theme', 'donut', 'speed']);

/**
 * Root Application Controller.
 * Persists settings in localStorage, supports named templates,
 * and uses idle-typing detection for smooth preview updates.
 */
export function createApp() {
  let state = loadState();
  let idleTimer = null;

  const preview = SvgPreview({
    initialUrl: svgService.getPreviewUrl(state)
  });

  const exportBar = ExportBar({
    initialFormat: 'markdown',
    getSnippet: (format) => svgService.getExportSnippet(state, format),
    onDownload: () => svgService.downloadSvg(state)
  });

  function renderNow() {
    clearTimeout(idleTimer);
    preview.update(svgService.getPreviewUrl(state));
  }

  function schedulePreviewUpdate(key) {
    saveState(state);
    exportBar.refresh();
    clearTimeout(idleTimer);

    if (IMMEDIATE_KEYS.has(key)) {
      renderNow();
      return;
    }

    preview.setStatus('Typing...');
    idleTimer = setTimeout(renderNow, TYPING_IDLE_MS);
  }

  const controls = ControlsPanel({
    state,
    onChange: (key, value) => {
      state = { ...state, [key]: value };
      schedulePreviewUpdate(key);
    }
  });

  const templatesPanel = TemplatesPanel({
    getState: () => state,
    onApply: (templateState) => {
      clearTimeout(idleTimer);
      state = cloneState(templateState);
      saveState(state);
      controls.sync(state);
      exportBar.refresh();
      renderNow();
    }
  });

  const header = Header({
    onReset: () => {
      clearTimeout(idleTimer);
      state = cloneState(DEFAULT_CUSTOMIZATION);
      saveState(state);
      controls.sync(state);
      exportBar.refresh();
      renderNow();
    }
  });

  const sidebar = el('div', { className: 'controls-stack' }, templatesPanel, controls.element);

  return Shell({
    header,
    primary: [preview.element, exportBar.element],
    sidebar
  });
}
