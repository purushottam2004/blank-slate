const fs = require('node:fs')
const path = require('node:path')

/**
 * Shared workspace env first, then this app's .env (app wins on conflict).
 * Values already in the process environment are left alone.
 */
function readEnvMap(filePath) {
  /** @type {Record<string, string>} */
  const target = {}
  if (!fs.existsSync(filePath)) return target
  const text = fs.readFileSync(filePath, 'utf8')
  for (const line of text.split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq <= 0) continue
    const key = trimmed.slice(0, eq).trim()
    let value = trimmed.slice(eq + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    target[key] = value
  }
  return target
}

const appDir = __dirname
const workspaceRoot = path.resolve(appDir, '../..')
const merged = {
  ...readEnvMap(path.join(workspaceRoot, '.env')),
  ...readEnvMap(path.join(appDir, '.env')),
}

for (const [key, value] of Object.entries(merged)) {
  if (process.env[key] === undefined) {
    process.env[key] = value
  }
}

/** @type {import('expo/config').ExpoConfig} */
module.exports = {
  name: 'Blank Slate Two',
  slug: 'blankslate-mobile2',
  scheme: 'blankslate-mobile2',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'light',
  plugins: ['expo-router', 'expo-sqlite', 'expo-status-bar'],
  experiments: {
    typedRoutes: true,
  },
  ios: {
    supportsTablet: true,
    infoPlist: {
      NSAppTransportSecurity: {
        NSAllowsLocalNetworking: true,
      },
    },
  },
  android: {
    usesCleartextTraffic: true,
    adaptiveIcon: {
      backgroundColor: '#E6F4FE',
      foregroundImage: './assets/android-icon-foreground.png',
      backgroundImage: './assets/android-icon-background.png',
      monochromeImage: './assets/android-icon-monochrome.png',
    },
    predictiveBackGestureEnabled: false,
  },
  web: {
    bundler: 'metro',
    output: 'single',
    favicon: './assets/favicon.png',
  },
}
