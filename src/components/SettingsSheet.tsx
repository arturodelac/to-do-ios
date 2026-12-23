import type { AppSettings } from '../types';
import { getPlatformInfo } from '../utils/native';
import { CloseIcon } from './Icons';

interface SettingsSheetProps {
  isOpen: boolean;
  settings: AppSettings;
  completedCount: number;
  onClose: () => void;
  onUpdateSettings: (next: AppSettings) => void;
  onClearCompleted: () => void;
  onResetDemo: () => void;
}

export function SettingsSheet({
  isOpen,
  settings,
  completedCount,
  onClose,
  onUpdateSettings,
  onClearCompleted,
  onResetDemo
}: SettingsSheetProps) {
  if (!isOpen) return null;

  const { platform, isNative } = getPlatformInfo();

  return (
    <div
      className="sheet-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Settings"
      onClick={onClose}
    >
      <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="sheet-header">
          <h2>Settings</h2>
          <button
            type="button"
            className="icon-circle-btn"
            onClick={onClose}
            aria-label="Close settings"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="sheet-form">
          <label className="field">
            <span className="field-label">Greeting name (optional)</span>
            <input
              type="text"
              className="text-input"
              placeholder="Leave blank for “Welcome,”"
              value={settings.userName}
              maxLength={24}
              onChange={(e) =>
                onUpdateSettings({ ...settings, userName: e.target.value })
              }
            />
          </label>

          <label className="toggle-row">
            <span>iOS Haptic Feedback</span>
            <input
              type="checkbox"
              checked={settings.hapticsEnabled}
              onChange={(e) =>
                onUpdateSettings({
                  ...settings,
                  hapticsEnabled: e.target.checked
                })
              }
            />
          </label>

          <div className="settings-actions">
            <button
              type="button"
              className="btn-secondary"
              disabled={completedCount === 0}
              onClick={() => {
                onClearCompleted();
                onClose();
              }}
            >
              Clear Completed Tasks ({completedCount})
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                onResetDemo();
                onClose();
              }}
            >
              Reset Demo Tasks
            </button>
          </div>

          <div className="runtime-card">
            <div className="runtime-row">
              <span>Runtime</span>
              <strong>{isNative ? `Native (${platform})` : 'Web Preview'}</strong>
            </div>
            <div className="runtime-row">
              <span>Bundle ID</span>
              <code>com.artur.todoios</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
