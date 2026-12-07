# 📚 Epitube API — Documentazione

API REST basata su [json-server](https://github.com/typicode/json-server) che alimenta un sito in stile YouTube.

- **Base URL (dev):** `http://localhost:3001`
- **Tramite proxy Vite:** `/api` → `http://localhost:3001` (configurato in `vite.config.js`)

---

## 🚀 Avvio del server

```bash
npm run api
# → API active su http://localhost:3001
```

> In sviluppo conviene tenerlo in un terminale e `npm run dev` (Vite) nell'altro.

---

## 🗂️ Risorse

### `videos`

| Campo       | Tipo   | Descrizione                        |
|------------|--------|------------------------------------|
| `id`        | number | Identificativo univoco (auto)      |
| `title`     | string | Titolo del video                   |
| `description` | string | Descrizione del video            |
| `likes`     | number | Numero di like                     |
| `cover`     | string | URL immagine di copertina (thumbnail) |
| `link`      | string | URL del video su YouTube           |

### `comments` (tabella separata)

| Campo    | Tipo   | Descrizione                          |
|---------|--------|--------------------------------------|
| `id`     | number | Identificativo univoco del commento (auto) |
| `videoId` | number | Riferimento al video a cui appartiene |
| `text`   | string | Testo del commento                    |
| `likes`  | number | Numero di like del commento           |

> 💡 La relazione tra tabelle è "manualmente" tramite il campo `videoId`: json-server non gestisce relazioni.

---

## 📡 Endpoint e operazioni CRUD

### Video

| Metodo | URL                          | Descrizione              |
|--------|------------------------------|--------------------------|
| GET    | `/videos`                    | Lista tutti i video      |
| GET    | `/videos/:id`                | Singolo video            |
| POST   | `/videos`                    | Crea un nuovo video      |
| PATCH  | `/videos/:id`                | Aggiorna parziale (es. like) |
| PUT    | `/videos/:id`                | Sostituisce il video     |
| DELETE | `/videos/:id`                | Elimina il video         |

### Commenti

| Metodo | URL                          | Descrizione              |
|--------|------------------------------|--------------------------|
| GET    | `/comments`                  | Lista tutti i commenti   |
| GET    | `/comments/:id`              | Singolo commento         |
| POST   | `/comments`                  | Crea un commento         |
| PATCH  | `/comments/:id`              | Aggiorna parziale        |
| DELETE | `/comments/:id`              | Elimina il commento      |

### 🔍 Filtri e query string (solo GET)

| Query            | Esempio                        | Descrizione                     |
|------------------|--------------------------------|---------------------------------|
| `_eq` / `ne`     | `/videos?likes=42`             | Uguale a 42                    |
| `_gte` / `_lte`  | `/videos?likes_gte=10`         | likes >= 10                     |
| `_like`          | `/videos?q_like=title_*video*` | search nel campo title          |
| Relazioni        | `/comments?videoId=1`          | commenti del video con id 1     |

---

## 🧪 Esempi con cURL

### Creare un video
```bash
curl -X POST http://localhost:3001/videos \
  -H "Content-Type: application/json" \
  -d '{"title":"Il mio primo video","description":"Ciao!","likes":0,"cover":"https://img.youtube.com/vi/abc/hqdefault.jpg","link":"https://www.youtube.com/watch?v=abc"}'
```

### Mettere "like" a un video (aggiornamento parziale)
```bash
curl -X PATCH http://localhost:3001/videos/1 \
  -H "Content-Type: application/json" \
  -d '{"likes":43}'
```

### Creare un commento collegato a un video
```bash
curl -X POST http://localhost:3001/comments \
  -H "Content-Type: application/json" \
  -d '{"videoId":1,"text":"Bellissimo!","likes":0}'
```

---

## ⚛️ Integrazione nel frontend React (tramite proxy Vite)

Grazie al proxy configurato, non serve scrivere il host inProduction: usa `/api`.

```js
// GET — tutti i video
const videos = await fetch('/api/videos').then(r => r.json());

// GET — commenti di un singolo video
const comments = await fetch(`/api/comments?videoId=${id}`).then(r => r.json());

// POST — nuovo like su un video
await fetch(`/api/videos/${id}`, {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ likes: oldLikes + 1 }),
});

// POST — pubblica un commento
await fetch('/api/comments', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ videoId: id, text: 'Il mio commento', likes: 0 }),
});

// DELETE — elimina un video
await fetch(`/api/videos/${id}`, { method: 'DELETE' });
```

> ⚠️ Ricorda che `PATCH` richiede sempre l'intestazione `Content-Type: application/json`.

---

## 📦 Struttura dei file rilevanti

```
epitube/
├── db.json           # dati (tabelle) del json-server — modifica qui per il seeding
├── vite.config.js    # proxy /api → http://localhost:3001
└── package.json      # script "api": json-server db.json --port 3001
```

---

## ⚠️ Limiti di json-server

- Le relazioni (`videoId` in `comments`) non sono gestite automaticamente: filtra a mano con query string.
- I campi numerici nel body devono essere numeri, non stringhe (se mandi `"likes": "5"` il like non si somma).
- Non c'è autenticazione: per un sito reale considera Express + database vero.

Buon sviluppo! 🎬