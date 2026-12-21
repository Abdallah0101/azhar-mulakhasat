# مُلَخَّصات الأزهر — المستوى الثالث

Site estático (HTML/CSS/JS puro, RTL) com os ملخصات das 9 disciplinas do
المستوى الثالث da جامعة الأزهر.

Cada disciplina tem 3 itens:
1. **الكتاب الأساسي** — livro oficial, PDF formatado
2. **ملخص المنهج** — resumo completo do curso
3. **اسأل الذكاء الاصطناعي** — link do NotebookLM (Gemini) com a
   material carregada; o aluno pergunta e a IA responde só com base no منهج

## Como adicionar conteúdo

Edite `js/app.js` → array `DISCIPLINES`:

```js
{
  id: "fiqh",            // slug (usado na URL #/disc/fiqh)
  num: "٢",              // número árabe exibido
  title: "الفقه",
  desc: "...",
  status: "ready",
  items: {
    book:    { url: "content/fiqh/الكتاب الأساسي مادة الفقه.pdf" }, // ou null = "قريباً"
    summary: { url: "content/fiqh/summary.pdf" },
    ai:      { url: "https://notebooklm.google.com/..." },
  },
},
```

PDFs vão em `content/<id-do-item>/`. Suba com `git add/commit/push` —
o GitHub Pages publica sozinho a cada push na `main`.

## Rodando local

```bash
python3 -m http.server 8080
# http://localhost:8080
```

Live: https://abdallah0101.github.io/azhar-mulakhasat/
