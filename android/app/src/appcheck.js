import {
  initializeAppCheck,
  CustomProvider,
  ReCaptchaV3Provider
} from "firebase/app-check";
import { Capacitor } from "@capacitor/core";
import { FirebaseAppCheck } from "@capacitor-firebase/app-check";

const RECAPTCHA_SITE_KEY = "SUA_CHAVE_PUBLICA_DO_RECAPTCHA_V3";

export async function setupAppCheck(app) {
  // ---- Navegador / PWA: reCAPTCHA v3 ----
  if (!Capacitor.isNativePlatform()) {
    if (import.meta.env.DEV) {
      self.FIREBASE_APPCHECK_DEBUG_TOKEN = true; // token de debug no localhost
    }
    return initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(RECAPTCHA_SITE_KEY),
      isTokenAutoRefreshEnabled: true
    });
  }

  // ---- Android nativo: Play Integrity via plugin ----
  await FirebaseAppCheck.initialize({
    isTokenAutoRefreshEnabled: true,
    debug: import.meta.env.DEV // provedor de debug só em build de desenvolvimento
  });

  const provider = new CustomProvider({
    getToken: async () => {
      // Sempre pedir token novo: o SDK já faz o cache
      const { token, expireTimeMillis } = await FirebaseAppCheck.getToken({
        forceRefresh: true
      });

      const exp = Number(expireTimeMillis);
      return {
        token,
        // se o plugin não devolver validade, usa 30 min (o SDK renova antes)
        expireTimeMillis:
          Number.isFinite(exp) && exp > Date.now()
            ? exp
            : Date.now() + 30 * 60 * 1000
      };
    }
  });

  return initializeAppCheck(app, {
    provider,
    isTokenAutoRefreshEnabled: true
  });
}