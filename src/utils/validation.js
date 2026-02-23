// Email validasyon fonksiyonu
export const isValidEmail = (email) => {
  // RFC 5322 standardına uygun basitleştirilmiş regex
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  
  if (!emailRegex.test(email)) {
    return false;
  }
  
  // Email uzunluk kontrolü
  if (email.length > 254) {
    return false;
  }
  
  // @ işaretinden önce ve sonra karakter olmalı
  const parts = email.split('@');
  if (parts.length !== 2) {
    return false;
  }
  
  const [localPart, domain] = parts;
  
  // Local part kontrolü (@ öncesi)
  if (localPart.length === 0 || localPart.length > 64) {
    return false;
  }
  
  // Domain kontrolü (@ sonrası)
  if (domain.length === 0 || domain.length > 255) {
    return false;
  }
  
  // Domain'de en az bir nokta olmalı
  if (!domain.includes('.')) {
    return false;
  }
  
  // Son nokta sonrası en az 2 karakter olmalı (TLD)
  const domainParts = domain.split('.');
  const tld = domainParts[domainParts.length - 1];
  if (tld.length < 2) {
    return false;
  }
  
  return true;
};

// Şifre güvenlik kontrolü
export const isStrongPassword = (password) => {
  // En az 6 karakter
  if (password.length < 6) {
    return { valid: false, message: 'Şifre en az 6 karakter olmalıdır' };
  }
  
  return { valid: true, message: '' };
};

// Kullanıcı adı kontrolü
export const isValidUsername = (username) => {
  // 3-20 karakter arası
  if (username.length < 3 || username.length > 20) {
    return { valid: false, message: 'Kullanıcı adı 3-20 karakter arası olmalıdır' };
  }
  
  // Sadece harf, rakam, alt çizgi ve tire
  const usernameRegex = /^[a-zA-Z0-9_-]+$/;
  if (!usernameRegex.test(username)) {
    return { valid: false, message: 'Kullanıcı adı sadece harf, rakam, _ ve - içerebilir' };
  }
  
  return { valid: true, message: '' };
};
