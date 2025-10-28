
// templates.js - micro templates + sample data
export const tpl = (str, data={}) =>
  str.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, key) => {
    return key.split('.').reduce((acc, k) => acc?.[k], data) ?? '';
  });

export const projects = [
  { id: 'reforco', titulo: 'Reforço Escolar', status: 'Ativo', categoria: 'Educação', ano: 2025, img: 'img/proj1.jpg', desc: 'Aulas de apoio para crianças do bairro.' },
  { id: 'saude',   titulo: 'Atenção Básica',   status: 'Em andamento', categoria: 'Saúde', ano: 2025, img: 'img/proj2.jpg', desc: 'Ações de prevenção e orientação de saúde.' },
  { id: 'horta',   titulo: 'Horta & Reciclagem', status: 'Planejado', categoria: 'Meio Ambiente', ano: 2025, img: 'img/proj3.jpg', desc: 'Oficinas de compostagem e hortas comunitárias.' }
];

export const cardTemplate = (p) => tpl(`
<article class="card">
  <div class="card__thumb"><img src="{{img}}" alt="{{titulo}}"></div>
  <div class="card__body">
    <h3>{{titulo}}</h3>
    <p class="text-muted">{{desc}}</p>
    <div class="card__meta">
      <span class="badge badge--info">{{status}}</span>
      <span class="tag">{{categoria}}</span>
      <span class="tag">{{ano}}</span>
    </div>
    <a class="btn mt-2" href="#/projetos/{{id}}">Saiba mais</a>
  </div>
</article>
`, p);

export const alertTemplate = (type='info', msg='') => tpl(`
<div class="alert alert--{{type}}">{{msg}}</div>
`, { type, msg });

export const pageTemplates = {
  home: () => `
  <section class="section">
    <div class="container">
      <h1>Bem-vindo à Plataforma ONG</h1>
      <p class="text-muted">Transformando a estrutura da EP1/EP2 em uma aplicação interativa (EP3).</p>
    </div>
  </section>`,
  projetos: () => `
  <section class="section">
    <div class="container">
      <h2>Projetos</h2>
      <div class="projetos-grid mt-3" id="projetos-grid"></div>
    </div>
  </section>`,
  contato: () => `
  <section class="section">
    <div class="container">
      <h2>Contato</h2>
      <p class="text-muted">Envie uma mensagem para nossa equipe.</p>
    </div>
  </section>`,
};
