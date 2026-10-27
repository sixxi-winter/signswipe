import { Capacitor, CapacitorHttp } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Browser } from '@capacitor/browser';

if (Capacitor.isNativePlatform()) {
  document.documentElement.classList.add('native-app');
  const resize = () => document.documentElement.style.setProperty('--native-height', `${window.visualViewport?.height || window.innerHeight}px`);
  resize();
  window.addEventListener('resize', resize);
  window.visualViewport?.addEventListener('resize', resize);
  window.signSwipeNative = { App, Browser, CapacitorHttp, placesBaseUrl: __PLACES_BASE_URL__ };
}
