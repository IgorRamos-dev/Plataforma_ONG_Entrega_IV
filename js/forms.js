
// forms.js - validações e consistência de dados
export const $ = (sel, root=document) => root.querySelector(sel);
export const $$ = (sel, root=document) => [...root.querySelectorAll(sel)];

const onlyDigits = (v='') => (v||'').replace(/\D+/g, '');

export const validators = {
  required: (v) => (v?.trim()?.length ? true : 'Campo obrigatório.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? true : 'E-mail inválido.'),
  cpf: (v) => {
    const s = onlyDigits(v);
    if (s.length !== 11) return 'CPF deve ter 11 dígitos.';
    if (/^(\d)\1{10}$/.test(s)) return 'CPF inválido.';
    // cálculo dígitos verificadores
    const calc = (base, fac) => {
      let sum = 0;
      for (let i=0; i<base.length; i++) sum += parseInt(base[i],10) * fac--;
      const r = sum % 11;
      return (r < 2) ? 0 : 11 - r;
    };
    const d1 = calc(s.slice(0,9), 10);
    const d2 = calc(s.slice(0,10), 11);
    if (parseInt(s[9],10) !== d1 || parseInt(s[10],10) !== d2) return 'CPF inválido.';
    return true;
  },
  cep: (v) => (onlyDigits(v).length === 8 ? true : 'CEP deve ter 8 dígitos.'),
  telefone: (v) => {
    const d = onlyDigits(v);
    return (d.length >= 10 && d.length <= 11) ? true : 'Telefone inválido.';
  },
  data: (v) => {
    if(!v) return 'Data inválida.';
    const dt = new Date(v);
    if (isNaN(dt.getTime())) return 'Data inválida.';
    return true;
  }
};

export function attachFormValidation(form){
  if(!form) return;
  const fields = $$('input, select, textarea', form);
  const showError = (el, msg) => {
    el.setAttribute('aria-invalid', 'true');
    let s = el.parentElement.querySelector('.form-error');
    if(!s){
      s = document.createElement('div');
      s.className = 'form-error';
      el.parentElement.appendChild(s);
    }
    s.textContent = msg || '';
  };
  const clearError = (el) => {
    el.removeAttribute('aria-invalid');
    const s = el.parentElement.querySelector('.form-error');
    if(s) s.textContent = '';
  };
  const checkField = (el) => {
    const rules = (el.dataset.validate || '').split('|').map(r => r.trim()).filter(Boolean);
    for(const r of rules){
      const fn = validators[r];
      if(!fn) continue;
      const res = fn(el.value);
      if(res !== true){
        showError(el, res);
        return false;
      }
    }
    clearError(el);
    return true;
  };
  // validate on blur/input
  fields.forEach(el => {
    el.addEventListener('blur', () => checkField(el));
    el.addEventListener('input', () => clearError(el));
  });
  // save draft
  const KEY = 'draft:'+ (form.getAttribute('id') || 'form');
  form.addEventListener('input', () => {
    const data = {};
    fields.forEach(el => data[el.name || el.id || ''] = el.value);
    localStorage.setItem(KEY, JSON.stringify(data));
  });
  // restore draft
  const fromLS = localStorage.getItem(KEY);
  if(fromLS){
    try{
      const data = JSON.parse(fromLS);
      fields.forEach(el => {
        const k = el.name || el.id || '';
        if(k && data[k] != null) el.value = data[k];
      });
    }catch(e){}
  }
  // submit
  form.addEventListener('submit', (e) => {
    let ok = true;
    fields.forEach(el => { if(!checkField(el)) ok = false; });
    if(!ok){
      e.preventDefault();
      const container = form.querySelector('.form-summary') || form;
      const div = document.createElement('div');
      div.className = 'alert alert--danger';
      div.textContent = 'Por favor, corrija os campos destacados.';
      container.prepend(div);
      setTimeout(()=>div.remove(), 4000);
    }else{
      localStorage.removeItem(KEY);
    }
  });
}
