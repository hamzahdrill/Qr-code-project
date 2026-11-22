# URL to QR Code Generator

A small Node.js project that turns a URL into a QR code. It has two ways to use it:

- **Web app and REST API** (Express): type a URL in the browser, or call `GET /api/qr`, and get a PNG or SVG QR code back.
- **Command-line tool**: the original version, which prompts for a URL, saves the QR code as a PNG and logs the input to a text file.

## Features

- `GET /api/qr?url=...&format=png|svg` returns the QR image directly.
- Input validation: only well-formed `http` and `https` URLs are accepted, `https://` is added when missing, URLs over 2048 characters are rejected, and bad input returns a `400` JSON error.
- Simple browser page (`public/index.html`) with format choice and a download link.
- `GET /health` endpoint for uptime checks.
- Original CLI kept as `cli.js`.

## Tech stack

Node.js (ES modules), Express 5, qr-image, inquirer, nodemon (development).

## Getting started

Requires Node.js 18 or later.

```bash
git clone https://github.com/hamzahdrill/Qr-code-project.git
cd Qr-code-project
npm install
npm start
```

Open http://localhost:3001 in your browser. Set the `PORT` environment variable to use a different port.

### API

```
GET /api/qr?url=example.com            -> PNG image
GET /api/qr?url=https://example.com&format=svg  -> SVG image
GET /health                            -> {"status":"ok"}
```

Invalid input returns HTTP 400 with a message:

```json
{ "error": "Provide a valid http(s) URL in the 'url' query parameter." }
```

### Command-line version

```bash
npm run cli
```

Enter a URL when prompted. The QR code is saved as `Your_custom_qr.png` and the URL as `URL_feedback.txt` in the current folder.

## Project structure

```
.
├── index.js          # Express server and /api/qr endpoint
├── cli.js            # Original command-line tool
├── public/
│   └── index.html    # Browser interface
├── package.json
└── .gitignore
```

## Ideas for next steps

- Add automated tests for the URL validation.
- Add size and error-correction options to the endpoint.
- Deploy to a free host and add the live link here.
