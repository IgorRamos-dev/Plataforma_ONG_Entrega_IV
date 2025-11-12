# Otimização para Produção

Recomendações e scripts:

1. Minificação
- JavaScript: use `terser` (node) ou `esbuild`/`rollup`/`webpack --mode production`.
- CSS: use `cssnano` ou ferramentas do bundler.
- HTML: use `html-minifier` ou plugin do bundler.

Exemplo (package.json scripts):
```json
{
  "scripts": {
    "build": "webpack --mode production",
    "minify:js": "terser dist/*.js --compress --mangle -o dist/app.min.js",
    "minify:css": "postcss dist/*.css --use cssnano -d dist/",
    "compress:images": "imagemin src/images/* --out-dir=dist/images"
  }
}
```

2. Compressão de imagens
- Use `imagemin` com plugins (`imagemin-mozjpeg`, `imagemin-pngquant`, `imagemin-webp`).
- Gere WebP/AVIF para navegadores suportados; mantenha fallback.

3. HTTP compression e caching
- Habilite Gzip/Brotli no servidor (NGINX, Cloudflare, Vercel).
- Adicione `Cache-Control` e fingerprinting (content-hashed filenames) para assets.

4. Lighthouse
- Rode Lighthouse e otimize os maiores impactos (render-blocking JS/CSS, imagens, unused JS).

Observação: os scripts acima são modelos; ajuste conforme o bundler do projeto.
