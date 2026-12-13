import * as WebBrowser from 'expo-web-browser';
import { Linking, Platform } from 'react-native';

import { company } from '@/data/company';

export function openUrl(url: string) {
  if (!url) return;
  Linking.openURL(url).catch(() => {});
}

export function openMap(address: string) {
  openUrl('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address));
}

// "Trafo Link Profile" in the website menu opens the company profile PDF.
// Android's in-app browser cannot show PDFs, so it hands the file to the phone's own viewer.
export function openProfile() {
  if (Platform.OS === 'android') {
    openUrl(company.profilePdf);
  } else {
    WebBrowser.openBrowserAsync(company.profilePdf).catch(() => openUrl(company.profilePdf));
  }
}
