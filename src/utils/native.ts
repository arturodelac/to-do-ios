import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { StatusBar, Style } from '@capacitor/status-bar';

export async function initNativeUI(): Promise<void> {
  if (!Capacitor.isNativePlatform()) {
    return;
  }

  try {
    // Style.Light gives dark status bar text/icons on a light background on iOS
    await StatusBar.setStyle({ style: Style.Light });
    await StatusBar.setOverlaysWebView({ overlay: true });
  } catch {
    // Ignore on platforms where StatusBar APIs are unavailable
  }
}

export async function triggerHaptic(
  enabled: boolean,
  style: 'light' | 'medium' = 'light'
): Promise<void> {
  if (!enabled || !Capacitor.isNativePlatform()) {
    return;
  }

  try {
    await Haptics.impact({
      style: style === 'medium' ? ImpactStyle.Medium : ImpactStyle.Light
    });
  } catch {
    // Safe fallback if haptics aren't supported on simulator/device
  }
}

export function getPlatformInfo() {
  return {
    platform: Capacitor.getPlatform(),
    isNative: Capacitor.isNativePlatform()
  };
}
