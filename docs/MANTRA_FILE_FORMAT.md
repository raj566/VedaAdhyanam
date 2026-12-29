# Mantra file format (`*.veda.json`)

One file per mantra. A file may also hold a backup of several mantras in a `mantras` array.

```json
{
  "app": "Veda Adhyayana",
  "version": 2,
  "mantras": [
    {
      "id": "my-mantra-1",
      "title": "My mantra",
      "category": "Vedic Chanting",
      "description": "Taught by my Guru",
      "duration": 95.4,
      "verses": [
        {
          "start": 0,
          "end": 6.2,
          "devanagari": "(line one in Devanagari)",
          "telugu": "",
          "iast": "(line one in IAST)",
          "meaning": "(optional meaning)",
          "swaraPattern": [0, 1, 2]
        }
      ],
      "audioType": "audio/mpeg",
      "audioBase64": "<optional base64 of the recording>"
    }
  ]
}
```

- `start` / `end` are seconds into the recording. Each line's `end` should equal the next line's `start`.
- `telugu` may be empty; the app transliterates from Devanagari.
- `audioBase64` is optional. Without it, the recipient gets text and timings and must attach audio via Guru Studio.
- Importing a file whose `id` already exists updates that mantra. A matching title with a different `id` is added as “(Copy)”.
- A single mantra object (without the `mantras` wrapper) is also accepted.
