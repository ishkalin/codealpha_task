Place your audio files here.

To make the "Kesariya" song play/pause in the app:
- Add the MP3 file named `kesariya.mp3` to this folder.
- Start a local server (e.g., Live Server in VS Code or `npx http-server`) and open the app.

Example file path from the app: `music/kesariya.mp3`

Notes:
- Using a real MP3 avoids CORS/403 issues that happen when hotlinking from some hosts.
- If you prefer a different filename, update the `audio` field for the song in `script.js` accordingly.