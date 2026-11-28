import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

const CHAVE_TOKEN = 'token';

// No web nao existe Keychain/Keystore: usamos sessionStorage (nao persiste em
// disco e some ao fechar a aba) em vez de localStorage em texto puro.
async function salvarToken(valor) {
  if (Platform.OS === 'web') {
    window.sessionStorage.setItem(CHAVE_TOKEN, valor);
  } else {
    await SecureStore.setItemAsync(CHAVE_TOKEN, valor);
  }
}

async function lerToken() {
  if (Platform.OS === 'web') {
    return window.sessionStorage.getItem(CHAVE_TOKEN);
  }
  return SecureStore.getItemAsync(CHAVE_TOKEN);
}

// Login simplificado: gera o token da sessao e guarda de forma segura
export async function entrar(email) {
  const token = `tok_${email}_${Date.now()}`;
  await salvarToken(token);
  return token;
}

export async function obterToken() {
  return lerToken();
}
