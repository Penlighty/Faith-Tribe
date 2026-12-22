import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

/**
 * Returns true when running inside a native Capacitor shell (Android / iOS).
 */
export function isNativePlatform(): boolean {
  return Capacitor.isNativePlatform();
}

/**
 * Syncs the native Android status bar color and icon contrast with the active theme.
 */
export async function syncNativeStatusBar(isDark: boolean): Promise<void> {
  if (!isNativePlatform()) return;
  try {
    await StatusBar.setBackgroundColor({ color: isDark ? '#111714' : '#2F5D3A' });
    await StatusBar.setStyle({ style: Style.Dark });
  } catch {
    // Non-fatal on web or unsupported OS versions
  }
}

/**
 * Hides the native splash screen smoothly after the app UI mounts.
 */
export async function hideNativeSplashScreen(): Promise<void> {
  if (!isNativePlatform()) return;
  try {
    await SplashScreen.hide();
  } catch {
    // Ignore if already hidden
  }
}

/**
 * Registers a hardware back-button handler on Android.
 * Return `true` from `onBack` to consume the event (e.g., navigate within the app).
 * Return `false` to exit/minimize the app.
 */
export function registerAndroidBackButton(onBack: () => boolean): () => void {
  if (!isNativePlatform()) return () => {};

  let listenerPromise = CapApp.addListener('backButton', ({ canGoBack }) => {
    const handled = onBack();
    if (!handled) {
      if (canGoBack) {
        window.history.back();
      } else {
        CapApp.exitApp();
      }
    }
  });

  return () => {
    listenerPromise.then((handle) => handle.remove()).catch(() => {});
  };
}
