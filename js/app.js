
// app.js - SPA básica + roteador por hash + integração com templates/forms
import { pageTemplates, projects, cardTemplate, alertTemplate } from './templates.js';
import { attachFormValidation, $, $$ } from './forms.js';

const routes = {
  '/': 'home',
  '/home': 'home',
  '/projetos': 'projetos',
  '/contato': 'contato',
};

function parseHash(){
  const h = location.hash.slice(1) || '/';
  return h;
}

function resolveRoute(hashPath){
  // supports detail: #/projetos/<id>
  const parts = hashPath.split('/').filter(Boolean); // ['projetos','id']
  if(parts.length === 0) return { name: 'home', params: [] };
  if(parts[0] === 'projetos' && parts[1]) return { name: 'projetos:detail', params: [parts[1]] };
  const key = '/'+parts[0];
  return { name: routes[key] || 'home', params: [] };
}

function render(name, params=[]){
  const mount = document.getElementById('app');
  if(!mount) return; // progressive enhancement
  let html = '';
  if(name === 'home') html = pageTemplates.home();
  if(name === 'projetos') html = pageTemplates.projetos();
  if(name === 'contato') html = pageTemplates.contato();
  if(name === 'projetos:detail'){
    const p = projects.find(x => x.id === params[0]);
    html = p ? `
      <section class="section"><div class="container">
        <a class="btn outline" href="#/projetos">← Voltar</a>
        <div class="grid-12 mt-3">
          <div class="col-6 md:col-12">
            <img src="${p.img}" alt="${p.titulo}" style="width:100%;border-radius:16px">
          </div>
          <div class="col-6 md:col-12">
            <h2>${p.titulo}</h2>
            <p class="text-muted">${p.desc}</p>
            <div class="card__meta">
              <span class="badge badge--info">${p.status}</span>
              <span class="tag">${p.categoria}</span>
              <span class="tag">${p.ano}</span>
            </div>
          </div>
        </div>
      </div></section>
    ` : alertTemplate('warning','Projeto não encontrado.');
  }
  mount.innerHTML = html;

  // After render hooks
  if(name === 'projetos'){
    const grid = document.getElementById('projetos-grid');
    if(grid){
      grid.innerHTML = projects.map(cardTemplate).join('');
    }
  }
  // attach validation if form exists
  const form = document.getElementById('form-inscricao');
  if(form){ attachFormValidation(form); }
}

function onNavigate(){
  const info = resolveRoute(parseHash());
  render(info.name, info.params);
}

export function bootstrapSPA(){
  const mount = document.getElementById('app');
  if(!mount) return; // no SPA container -> skip
  window.addEventListener('hashchange', onNavigate);
  onNavigate();
}

// Enhance existing static page (validation even outside SPA)
export function enhanceForms(){
  const forms = document.querySelectorAll('form');
  forms.forEach(f => {
    // auto-tag common fields if not tagged
    const map = {
      cpf: 'cpf', cep: 'cep', email: 'email',
      telefone: 'telefone', celular: 'telefone',
      nascimento: 'data', data: 'data'
    };
    for(const [name, rule] of Object.entries(map)){
      const el = f.querySelector(`[name="${name}"]`) || f.querySelector(`#${name}`);
      if(el && !el.dataset.validate){
        el.dataset.validate = `required|${rule}`;
      }
    }
    // generic requireds
    $$('input[required], select[required], textarea[required]', f).forEach(el => {
      if(!el.dataset.validate) el.dataset.validate = 'required';
    });
  });
  const main = document.getElementById('form-inscricao') || document.querySelector('form');
  if(main) attachFormValidation(main);
}

document.addEventListener('DOMContentLoaded', () => {
  bootstrapSPA();
  enhanceForms();
});
