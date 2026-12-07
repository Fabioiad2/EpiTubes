# 🎬 Epitube

Sito in stile YouTube costruito con **React** (componenti class) e **Vite**, alimentato da una **API REST** basata su `json-server`.

## 🧰 Stack tecnico

| Layer    | Tecnologia                          |
|----------|-------------------------------------|
| Frontend | React 19, react-bootstrap, Vite      |
| Backend  | json-server (fake REST API)          |
| Styling  | Bootstrap 5 / react-bootstrap + CSS  |

## 📋 Funzionalità

- Griglia di video con copertina e titolo, responsive (`sm`/`md`/`lg`)
- Click su un video: si aprono i dettagli con player YouTube embed, descrizione e numero di like
- Lista dei commenti associati al video selezionato (relazione via `videoId`)
- Indicatore di caricamento (`Spinner`) durante le fetch
- **Gestione video**: elimina (`DELETE`) e modifica tramite modale bootstrap (`PATCH`)

## 🚀 Avvio del progetto

Servono **due terminali**, frontend e backend:

```bash
# 1. Installa le dipendenze
npm install

# 2. Terminal A — API (json-server su porta 3001)
npm run api

# 3. Terminal B — Frontend (Vite dev server)
npm run dev
```

L'app è raggiungibile da `http://localhost:5173` (URL indicato da Vite a schermo).

> 💡 Per il deploy di produzione usa `npm run build` e pubblica la cartella `dist/`.

## 📜 Script npm

| Script            | Descrizione                                  |
|-------------------|---------------------------------------------|
| `npm run dev`     | Avvia il dev server Vite                     |
| `npm run build`   | Build di produzione in `dist/`               |
| `npm run api`     | Avvia json-server su `http://localhost:3001` |
| `npm run preview` | Anteprima della build di produzione          |
| `npm run lint`    | Linter Oxlint                                |

## 🗂️ Struttura del progetto

```
epitube/
├── db.json                    # Dati (video e commenti) del json-server
├── vite.config.js             # Proxy /api → http://localhost:3001
├── index.html                 # Entry point HTML
├── public/                    # Asset statici (favicon, icone)
└── src/
    ├── main.jsx               # Mount di React nel DOM
    ├── App.jsx                # Componente principale: stato, fetch CRUD e modale modifica
    ├── App.css / index.css    # Stili globali
    ├── components/
    │   ├── DetailVideo.jsx    # Dettaglio video: embed, descrizione, commenti
    │   └── ModalForm.jsx      # Modale bootstrap con form di modifica del video
    └── assets/                # Immagini di supporto
```

## 🔌 API

Il backend espone le risorse `videos` e `comments`. In sviluppo il frontend chiama direttamente `http://localhost:3001` (in `App.jsx`), oppure — se preferisci il proxy Vite — usa il path `/api`.

📖 Documentazione completa di endpoint, campi, filtri ed esempi cURL: vedi **[API.md](./API.md)**.

## 🔄 Architettura dati

- **Flusso**: `json-server` (porta 3001) → `fetch` in `App.jsx` → stato del componente → render con react-bootstrap.
- **Navigazione**: cliccando un video, `onSelectVideo(id)` carica i dettagli (`/videos/:id`) e i commenti relativi (`/comments?videoId=:id`).
- I commenti sono collegati ai video tramite il campo `videoId` (relazione manuale, gestita con query string).

### ✏️ CRUD dalla UI

| Azione | Cosa succede |
|--------|--------------|
| **Elimina** | `DELETE /videos/:id` e refresh della griglia |
| **Modifica** | Apre la modale (`showModal`) con i dati del video caricati da `/videos/:id`; il submit invia `PATCH /videos/:id` con header JSON e, se ok, chiude la modale e aggiorna la lista |

## 📝 Licenza / Note

Progetto didattico — nessun'autenticazione né persistenza reale oltre a `db.json`. Modifica `db.json` per cambiare i dati di esempio.