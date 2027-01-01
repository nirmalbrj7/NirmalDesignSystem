/*! Nirmal Homura 0.8.0: theme registration. Load before nds.js. */
window.NDS = window.NDS || {};
window.NDS.theme = {"id":"homura","name":"Homura","kanji":"炎","title":"Nirmal Homura","tagline":"Flame on ivory paper. Fire red, sumi ink and gold, set like a poster, for launches, talks and anything that needs energy.","defaultMode":"day","logo":{"tileRx":8,"tile":"","marks":"<path class=\"check\" d=\"M54 3.5C57 8 61.5 11 61.5 16.5 61.5 21 58 24.5 54 24.5S46.5 21 46.5 16.5C46.5 13 48.5 10.5 50.5 8.5 51 11 52 12.5 53 12.5 53 9.5 53 6.5 54 3.5Z\"/>","n":"<path class=\"ink\" d=\"M14 50V14h8.5L38 36.5V14h8.5v36H38L22.5 27.5V50z\"/>","sun":"<circle class=\"sun\" cx=\"54\" cy=\"18.5\" r=\"{sunR}\"/>"},"pattern":{"name":"Homura flame hem","tile":40,"w":40,"h":40,"svg":"<rect width=\"40\" height=\"40\" fill=\"{b}\"/><path d=\"M0 40C3 33 1 27 5 19 7 26 11 28 12 33 14 26 17 20 20 9 23 20 26 26 28 33 29 28 33 26 35 19 39 27 37 33 40 40Z\" fill=\"{a}\"/>"},"chart":{"marker":"diamond","bar":"blade","fill":"gradient","area":true,"rowColors":true},"icons":{"menu":"<path d=\"M4 6L20 6M4 12L20 12M4 18L20 18\"/>","close":"<path d=\"M6 6L18 18M18 6L6 18\"/>","arrow-left":"<path d=\"M19 12L5 12M11 6L5 12L11 18\"/>","arrow-right":"<path d=\"M5 12L19 12M13 6L19 12L13 18\"/>","arrow-up":"<path d=\"M12 19L12 5M6 11L12 5L18 11\"/>","arrow-down":"<path d=\"M12 5L12 19M6 13L12 19L18 13\"/>","chevron-left":"<path d=\"M15 6L9 12L15 18\"/>","chevron-right":"<path d=\"M9 6L15 12L9 18\"/>","chevron-up":"<path d=\"M6 15L12 9L18 15\"/>","chevron-down":"<path d=\"M6 9L12 15L18 9\"/>","external":"<path d=\"M14 4L20 4L20 10M20 4L11 13M18 14L18 19L17 20L5 20L4 19L4 7L5 6L10 6\"/>","home":"<path d=\"M4 10.5L12 4L20 10.5L20 20L4 20ZM10 20L10 14L14 14L14 20\"/>","more-horizontal":"<path fill=\"currentColor\" stroke=\"none\" d=\"M6 10.1L7.9 12L6 13.9L4.1 12Z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M12 10.1L13.9 12L12 13.9L10.1 12Z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M18 10.1L19.9 12L18 13.9L16.1 12Z\"/>","more-vertical":"<path fill=\"currentColor\" stroke=\"none\" d=\"M12 4.1L13.9 6L12 7.9L10.1 6Z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M12 10.1L13.9 12L12 13.9L10.1 12Z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M12 16.1L13.9 18L12 19.9L10.1 18Z\"/>","sidebar":"<path d=\"M4.25 4L19.75 4L21 5.25L21 18.75L19.75 20L4.25 20L3 18.75L3 5.25Z\"/><path d=\"M9 4L9 20\"/>","grid":"<rect x=\"4\" y=\"4\" width=\"6\" height=\"6\"/><rect x=\"14\" y=\"4\" width=\"6\" height=\"6\"/><rect x=\"4\" y=\"14\" width=\"6\" height=\"6\"/><rect x=\"14\" y=\"14\" width=\"6\" height=\"6\"/>","layout":"<path d=\"M4.25 3L19.75 3L21 4.25L21 19.75L19.75 21L4.25 21L3 19.75L3 4.25Z\"/><path d=\"M3 9L21 9M9 9L9 21\"/>","plus":"<path d=\"M12 5L12 19M5 12L19 12\"/>","minus":"<path d=\"M5 12L19 12\"/>","check":"<path d=\"M5 12.5L9.5 17L19 7\"/>","search":"<path d=\"M16.77 13.39L13.39 16.77L8.61 16.77L5.23 13.39L5.23 8.61L8.61 5.23L13.39 5.23L16.77 8.61Z\"/><path d=\"M20 20L15.5 15.5\"/>","filter":"<path d=\"M4 6L20 6M7 12L17 12M10 18L14 18\"/>","sort":"<path d=\"M7 4L7 20M4 17L7 20L10 17M17 20L17 4M14 7L17 4L20 7\"/>","edit":"<path d=\"M4 20L8 20L19 9L15 5L4 16ZM13 7L17 11\"/>","trash":"<path d=\"M4 7L20 7M9 7L9 4L15 4L15 7M6 7L7 20L17 20L18 7M10 11L10 17M14 11L14 17\"/>","copy":"<path d=\"M9.25 8L18.75 8L20 9.25L20 18.75L18.75 20L9.25 20L8 18.75L8 9.25Z\"/><path d=\"M16 8L16 5L15 4L5 4L4 5L4 15L5 16L8 16\"/>","download":"<path d=\"M12 4L12 15M7 10L12 15L17 10M4 20L20 20\"/>","upload":"<path d=\"M12 15L12 4M7 9L12 4L17 9M4 20L20 20\"/>","share":"<path d=\"M20.4 5.99L18.99 7.4L17.01 7.4L15.6 5.99L15.6 4.01L17.01 2.6L18.99 2.6L20.4 4.01Z\"/><path d=\"M8.4 12.99L6.99 14.4L5.01 14.4L3.6 12.99L3.6 11.01L5.01 9.6L6.99 9.6L8.4 11.01Z\"/><path d=\"M20.4 19.99L18.99 21.4L17.01 21.4L15.6 19.99L15.6 18.01L17.01 16.6L18.99 16.6L20.4 18.01Z\"/><path d=\"M8.2 10.8L15.8 6.4M8.2 13.2L15.8 17.6\"/>","link":"<path d=\"M10 14L12.85 15.19L15.7 14L18.7 11L19.88 8.15L18.7 5.3L15.85 4.12L13 5.3L12 6.3M14 10L11.15 8.81L8.3 10L5.3 13L4.12 15.85L5.3 18.7L8.15 19.88L11 18.7L12 17.7\"/>","refresh":"<path d=\"M4 12L6.36 6.34L12.05 4.01L17.7 6.4L20 9M20 4L20 9L15 9M20 12L17.64 17.66L11.95 19.99L6.3 17.6L4 15M4 20L4 15L9 15\"/>","undo":"<path d=\"M9 14L4 9L9 4M4 9L14 9L18.24 10.76L20 15L18.24 19.24L14 21L11 21\"/>","redo":"<path d=\"M15 14L20 9L15 4M20 9L10 9L5.76 10.76L4 15L5.76 19.24L10 21L13 21\"/>","save":"<path d=\"M4 4L16 4L20 8L20 20L4 20ZM8 4L8 9L15 9L15 4M8 20L8 14L16 14L16 20\"/>","send":"<path d=\"M21 3L10 14M21 3L14 21L10 14L3 10Z\"/>","settings":"<path d=\"M4 6L13 6M17 6L20 6M4 12L7 12M11 12L20 12M4 18L15 18\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M19.5 16.5L21 18L19.5 19.5L18 18Z\"/><path d=\"M16.92 6.8L15.8 7.92L14.2 7.92L13.08 6.8L13.08 5.2L14.2 4.08L15.8 4.08L16.92 5.2Z\"/><path d=\"M10.92 12.8L9.8 13.92L8.2 13.92L7.08 12.8L7.08 11.2L8.2 10.08L9.8 10.08L10.92 11.2Z\"/><path d=\"M18.92 18.8L17.8 19.92L16.2 19.92L15.08 18.8L15.08 17.2L16.2 16.08L17.8 16.08L18.92 17.2Z\"/>","logout":"<path d=\"M10 4L5 4L5 20L10 20M14 8L18 12L14 16M18 12L9 12\"/>","login":"<path d=\"M14 4L19 4L19 20L14 20M10 8L14 12L10 16M14 12L4 12\"/>","expand":"<path d=\"M4 9L4 4L9 4M15 4L20 4L20 9M20 15L20 20L15 20M9 20L4 20L4 15\"/>","collapse":"<path d=\"M9 4L9 9L4 9M20 9L15 9L15 4M15 20L15 15L20 15M4 15L9 15L9 20\"/>","drag":"<path fill=\"currentColor\" stroke=\"none\" d=\"M9 4.1L10.9 6L9 7.9L7.1 6Z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M15 4.1L16.9 6L15 7.9L13.1 6Z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M9 10.1L10.9 12L9 13.9L7.1 12Z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M15 10.1L16.9 12L15 13.9L13.1 12Z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M9 16.1L10.9 18L9 19.9L7.1 18Z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M15 16.1L16.9 18L15 19.9L13.1 18Z\"/>","info":"<path d=\"M20.84 15.66L15.66 20.84L8.34 20.84L3.16 15.66L3.16 8.34L8.34 3.16L15.66 3.16L20.84 8.34Z\"/><path d=\"M12 11v6\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M12 6.1L13.5 7.6L12 9.1L10.5 7.6Z\"/>","warning":"<path d=\"M12 3L2 20L22 20ZM12 10L12 14\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M12 16L13.5 17.5L12 19L10.5 17.5Z\"/>","error":"<path d=\"M8 3L16 3L21 8L21 16L16 21L8 21L3 16L3 8ZM12 8L12 13\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M12 15L13.5 16.5L12 18L10.5 16.5Z\"/>","success":"<path d=\"M20.84 15.66L15.66 20.84L8.34 20.84L3.16 15.66L3.16 8.34L8.34 3.16L15.66 3.16L20.84 8.34Z\"/><path d=\"M8 12.2l3 3 5-6.2\"/>","help":"<path d=\"M20.84 15.66L15.66 20.84L8.34 20.84L3.16 15.66L3.16 8.34L8.34 3.16L15.66 3.16L20.84 8.34Z\"/><path d=\"M9.5 9.5L10.7 8h2.6L14.5 9.5v1.4L12 12.6v1.4\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M12 15.5L13.5 17L12 18.5L10.5 17Z\"/>","bell":"<path d=\"M6 16L6 11L7.76 6.76L12 5L16.24 6.76L18 11L18 16L20 18L4 18ZM10 21L14 21\"/>","bell-off":"<path d=\"M6 16L6 11L7.4 7.14L10.96 5.09L15 5.8M18 11L18 16L20 18L8 18M10 21L14 21M3 3L21 21\"/>","lock":"<path d=\"M6.25 11L17.75 11L19 12.25L19 19.75L17.75 21L6.25 21L5 19.75L5 12.25Z\"/><path d=\"M8 11L8 8L9.17 5.17L12 4L14.83 5.17L16 8L16 11\"/>","unlock":"<path d=\"M6.25 11L17.75 11L19 12.25L19 19.75L17.75 21L6.25 21L5 19.75L5 12.25Z\"/><path d=\"M8 11L8 8L9.41 4.88L12.72 4L15.5 6\"/>","eye":"<path d=\"M2 12L3.15 10.19L6.52 6.81L12 5L17.48 6.81L20.85 10.19L22 12L20.85 13.81L17.48 17.19L12 19L6.52 17.19L3.15 13.81L2 12Z\"/><path d=\"M14.88 13.19L13.19 14.88L10.81 14.88L9.12 13.19L9.12 10.81L10.81 9.12L13.19 9.12L14.88 10.81Z\"/>","eye-off":"<path d=\"M3 3L21 21M10.6 5.1L12 5L17.48 6.81L20.85 10.19L22 12L19 15.9M6.6 6.6L3.21 9.98L2 12L3.15 13.81L6.52 17.19L12 19L17.4 17.4M9.9 9.9L9.31 11.91L10.18 13.82L12.09 14.69L14.1 14.1\"/>","shield":"<path d=\"M12 3L20 6L20 12L18.93 16.33L16.07 19.33L12 21L7.93 19.33L5.07 16.33L4 12L4 6Z\"/>","mail":"<path d=\"M4.25 5L19.75 5L21 6.25L21 17.75L19.75 19L4.25 19L3 17.75L3 6.25Z\"/><path d=\"M3 7L12 13L21 7\"/>","chat":"<path d=\"M4 5L20 5L20 16L9 16L4 20Z\"/>","phone":"<path d=\"M5 4L9 4L11 9L8.5 10.5L13.5 15.5L15 13L20 15L20 19L19 20L8.66 15.34L4 5L5 4Z\"/>","user":"<path d=\"M15.84 9.59L13.59 11.84L10.41 11.84L8.16 9.59L8.16 6.41L10.41 4.16L13.59 4.16L15.84 6.41Z\"/><path d=\"M4 21L6.34 15.34L12 13L17.66 15.34L20 21\"/>","users":"<path d=\"M12.36 9.39L10.39 11.36L7.61 11.36L5.64 9.39L5.64 6.61L7.61 4.64L10.39 4.64L12.36 6.61Z\"/><path d=\"M2 20L4.05 15.05L9 13L13.95 15.05L16 20M16 4.5L18.47 5.53L19.5 8L18.47 10.47L16 11.5M18 13.5L22 20\"/>","image":"<path d=\"M4.25 4L19.75 4L21 5.25L21 18.75L19.75 20L4.25 20L3 18.75L3 5.25Z\"/><path d=\"M9.94 10.1L9.1 10.94L7.9 10.94L7.06 10.1L7.06 8.9L7.9 8.06L9.1 8.06L9.94 8.9Z\"/><path d=\"M21 16L16 11L7 20\"/>","file":"<path d=\"M6 3L14 3L19 8L19 21L6 21ZM14 3L14 8L19 8\"/>","folder":"<path d=\"M3 6L4 5L9 5L11 7L20 7L21 8L21 18L20 19L4 19L3 18Z\"/>","calendar":"<path d=\"M4.25 5L19.75 5L21 6.25L21 19.75L19.75 21L4.25 21L3 19.75L3 6.25Z\"/><path d=\"M3 10L21 10M8 3L8 7M16 3L16 7\"/>","clock":"<path d=\"M20.65 15.58L15.58 20.65L8.42 20.65L3.35 15.58L3.35 8.42L8.42 3.35L15.58 3.35L20.65 8.42Z\"/><path d=\"M12 7L12 12L15 14\"/>","bookmark":"<path d=\"M6 3L18 3L18 21L12 17L6 21Z\"/>","tag":"<path d=\"M3 3L11 3L21 13L13 21L3 11Z\"/><path d=\"M8.94 8.1L8.1 8.94L6.9 8.94L6.06 8.1L6.06 6.9L6.9 6.06L8.1 6.06L8.94 6.9Z\"/>","star":"<path d=\"M12 2.5l2.4 6.3 6.6-.6-4.8 4.6 2.4 6.7L12 15.6l-6.6 3.9 2.4-6.7L3 8.2l6.6.6z\"/><path class=\"a\" fill=\"currentColor\" stroke=\"none\" d=\"M13.54 12.24L12.64 13.14L11.36 13.14L10.46 12.24L10.46 10.96L11.36 10.06L12.64 10.06L13.54 10.96Z\"/>","heart":"<path d=\"M12 20L9.93 18.54L6.07 14.76L4 9.5L5.58 6.38L8.92 5.34L12 7L15.08 5.34L18.42 6.38L20 9.5L17.93 14.76L14.07 18.54L12 20Z\"/>","quote":"<path d=\"M4 18L4 12L5.46 8.46L9 7M4 12L9 12L9 18L4 18ZM14 18L14 12L15.46 8.46L19 7M14 12L19 12L19 18L14 18Z\"/>","flag":"<path d=\"M5 21L5 4M5 4L17 4L15 8L17 12L5 12\"/>","play":"<path d=\"M7 4L20 12L7 20Z\"/>","pause":"<rect x=\"6\" y=\"4\" width=\"4\" height=\"16\"/><rect x=\"14\" y=\"4\" width=\"4\" height=\"16\"/>","stop":"<path d=\"M6.25 5L17.75 5L19 6.25L19 17.75L17.75 19L6.25 19L5 17.75L5 6.25Z\"/>","skip-forward":"<path d=\"M5 5L15 12L5 19ZM19 5L19 19\"/>","volume":"<path d=\"M4 9L8 9L13 5L13 19L8 15L4 15ZM16.5 8.5L17.93 12L16.5 15.5M19 6L21.48 12L19 18\"/>","mute":"<path d=\"M4 9L8 9L13 5L13 19L8 15L4 15ZM16 9L22 15M22 9L16 15\"/>","mic":"<path d=\"M11.6 3L12.4 3L15 5.6L15 11.4L12.4 14L11.6 14L9 11.4L9 5.6Z\"/><path d=\"M5 11L7.05 15.95L12 18L16.95 15.95L19 11M12 18L12 21\"/>","camera":"<path d=\"M3 8L4 7L7 7L9 4L15 4L17 7L20 7L21 8L21 19L20 20L4 20L3 19Z\"/><path d=\"M15.84 14.59L13.59 16.84L10.41 16.84L8.16 14.59L8.16 11.41L10.41 9.16L13.59 9.16L15.84 11.41Z\"/>","video":"<path d=\"M4.25 6L14.75 6L16 7.25L16 16.75L14.75 18L4.25 18L3 16.75L3 7.25Z\"/><path d=\"M16 10L21 7L21 17L16 14\"/>","map":"<path d=\"M3 6L9 4L15 6L21 4L21 18L15 20L9 18L3 20ZM9 4L9 18M15 6L15 20\"/>","map-pin":"<path d=\"M12 21L10.19 19.2L6.81 14.84L5 9.5L7.05 4.55L12 2.5L16.95 4.55L19 9.5L17.19 14.84L13.81 19.2L12 21Z\"/><path class=\"a\" fill=\"currentColor\" stroke=\"none\" d=\"M14.31 10.46L12.96 11.81L11.04 11.81L9.69 10.46L9.69 8.54L11.04 7.19L12.96 7.19L14.31 8.54Z\"/>","compass":"<path d=\"M20.65 15.58L15.58 20.65L8.42 20.65L3.35 15.58L3.35 8.42L8.42 3.35L15.58 3.35L20.65 8.42Z\"/><path d=\"M15.5 8.5L13.5 13.5L8.5 15.5L10.5 10.5Z\"/>","navigation":"<path d=\"M12 3L19 21L12 17L5 21Z\"/>","route":"<path d=\"M7.92 18.8L6.8 19.92L5.2 19.92L4.08 18.8L4.08 17.2L5.2 16.08L6.8 16.08L7.92 17.2Z\"/><path d=\"M19.92 6.8L18.8 7.92L17.2 7.92L16.08 6.8L16.08 5.2L17.2 4.08L18.8 4.08L19.92 5.2Z\"/><path d=\"M8 18L16 18L18.12 17.12L19 15L18.12 12.88L16 12L8 12L5.88 11.12L5 9L5.88 6.88L8 6L16 6\"/>","globe":"<path d=\"M20.65 15.58L15.58 20.65L8.42 20.65L3.35 15.58L3.35 8.42L8.42 3.35L15.58 3.35L20.65 8.42Z\"/><path d=\"M3 12L21 12M12 3L15.28 12L12 21L8.72 12L12 3Z\"/>","layers":"<path d=\"M12 3L21 8L12 13L3 8ZM3 12L12 17L21 12M3 16L12 21L21 16\"/>","locate":"<path d=\"M18.73 14.79L14.79 18.73L9.21 18.73L5.27 14.79L5.27 9.21L9.21 5.27L14.79 5.27L18.73 9.21Z\"/><path class=\"a\" fill=\"currentColor\" stroke=\"none\" d=\"M14.31 12.96L12.96 14.31L11.04 14.31L9.69 12.96L9.69 11.04L11.04 9.69L12.96 9.69L14.31 11.04Z\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3\"/>","walk":"<path d=\"M14.44 5.1L13.6 5.94L12.4 5.94L11.56 5.1L11.56 3.9L12.4 3.06L13.6 3.06L14.44 3.9Z\"/><path d=\"M9 21L12 14L15 17L15 21M7 12L10 8L14 8L16 12L19 12M12 14L13 8\"/>","building":"<path d=\"M4 21L4 5L12 3L12 21M12 8L20 10L20 21M3 21L21 21M7 9L9 9M7 13L9 13M7 17L9 17M15 13L17 13M15 17L17 17\"/>","anchor":"<path d=\"M19.69 19.19L15.18 20.88L8.82 20.88L4.31 19.19L4.31 16.81L8.82 15.12L15.18 15.12L19.69 16.81Z\"/><path d=\"M12 15V8\"/><path class=\"a\" fill=\"currentColor\" stroke=\"none\" d=\"M14.31 6.46L12.96 7.81L11.04 7.81L9.69 6.46L9.69 4.54L11.04 3.19L12.96 3.19L14.31 4.54Z\"/>","headset":"<path d=\"M2 10L2.59 8.59L4 8L20 8L21.41 8.59L22 10L22 15L21.41 16.41L20 17L16 17L14 14L10 14L8 17L4 17L2.59 16.41L2 15Z\"/>","hand":"<path d=\"M8 13L8 5.5L11 5.5L11 11M11 10L11 4.5L14 4.5L14 11M14 10.5L14 6L17 6L17 14L14.95 18.95L10 21L6.88 20.18L4.5 18L3 15L5.3 13L8 15.5\"/>","pinch":"<path d=\"M5 20L5.56 15.73L7.25 12.13L10.06 9.45L14 8M19 20L17.63 14.88L14 12\"/><path d=\"M15.44 9.6L14.6 10.44L13.4 10.44L12.56 9.6L12.56 8.4L13.4 7.56L14.6 7.56L15.44 8.4Z\"/>","gaze":"<path d=\"M2 10L4.13 7.5L10 5L15.88 7.5L18 10L15.88 12.5L10 15L4.13 12.5L2 10Z\"/><path d=\"M11.92 10.8L10.8 11.92L9.2 11.92L8.08 10.8L8.08 9.2L9.2 8.08L10.8 8.08L11.92 9.2Z\"/><path d=\"M14 14L21 21\"/>","cube":"<path d=\"M12 3L20 7.5L20 16.5L12 21L4 16.5L4 7.5ZM4 7.5L12 12L20 7.5M12 12L12 21\"/>","scan":"<path d=\"M4 8L4 4L8 4M16 4L20 4L20 8M20 16L20 20L16 20M8 20L4 20L4 16M4 12L20 12\"/>","window-spatial":"<path d=\"M5.5 4L18.5 4L21 6.5L21 14.5L18.5 17L5.5 17L3 14.5L3 6.5Z\"/><path d=\"M9 20L15 20\"/>","ornament":"<path d=\"M5.5 3L18.5 3L21 5.5L21 11.5L18.5 14L5.5 14L3 11.5L3 5.5Z\"/><path d=\"M9 17L15 17L17 19L17 19L15 21L9 21L7 19L7 19Z\"/>","recenter":"<path class=\"a\" fill=\"currentColor\" stroke=\"none\" d=\"M14.5 13.03L13.03 14.5L10.97 14.5L9.5 13.03L9.5 10.97L10.97 9.5L13.03 9.5L14.5 10.97Z\"/><path d=\"M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4\"/>","distance":"<path d=\"M3 12L21 12M3 8L3 16M21 8L21 16M7 10L5 12L7 14M17 10L19 12L17 14\"/>","portal":"<path d=\"M18.73 15.58L14.79 20.65L9.21 20.65L5.27 15.58L5.27 8.42L9.21 3.35L14.79 3.35L18.73 8.42Z\"/><path d=\"M14.88 13.99L13.19 16.8L10.81 16.8L9.12 13.99L9.12 10.01L10.81 7.2L13.19 7.2L14.88 10.01Z\"/>","plane":"<path d=\"M3 16L7 8L21 8L17 16ZM10 8L6 16M15 8L11 16\"/>","controller":"<path d=\"M7 8L17 8L20.87 9.84L21.9 14L21.2 17.4L20.38 18.6L18.96 18.92L17.7 18.2L15 16L9 16L6.3 18.2L5.04 18.92L3.62 18.6L2.8 17.4L2.1 14L3.13 9.84L7 8ZM7 11L7 14M5.5 12.5L8.5 12.5\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M16 10L17.5 11.51L16 13.01L14.5 11.51Z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M18 12.01L19.5 13.51L18 15.01L16.5 13.51Z\"/>","haptic":"<path d=\"M9.25 4L14.75 4L16 5.25L16 18.75L14.75 20L9.25 20L8 18.75L8 5.25Z\"/><path d=\"M4 8L4 16M20 8L20 16\"/>","chart-bar":"<path d=\"M5 20L5 12M11 20L11 5M17 20L17 15M3 20L21 20\"/>","chart-line":"<path d=\"M3 20L21 20M3 20L3 4M6 15L10 10L14 13L20 6\"/>","chart-pie":"<path d=\"M12 3L5.64 5.64L3 12L5.64 18.36L12 21L18.36 18.36L21 12L12 12ZM15 3.5L20.5 9L15 9Z\"/>","table":"<path d=\"M4.25 4L19.75 4L21 5.25L21 18.75L19.75 20L4.25 20L3 18.75L3 5.25Z\"/><path d=\"M3 10L21 10M3 15L21 15M9 4L9 20\"/>","database":"<path d=\"M19.69 7.19L15.18 8.88L8.82 8.88L4.31 7.19L4.31 4.81L8.82 3.12L15.18 3.12L19.69 4.81Z\"/><path d=\"M4 6L4 18L6.35 20.14L12 21L17.65 20.14L20 18L20 6M4 12L6.35 14.14L12 15L17.65 14.14L20 12\"/>","trend-up":"<path d=\"M3 17L9 11L13 15L21 7M15 7L21 7L21 13\"/>","trend-down":"<path d=\"M3 7L9 13L13 9L21 17M15 17L21 17L21 11\"/>","activity":"<path d=\"M3 12L7 12L10 4L14 20L17 12L21 12\"/>","sun":"<path d=\"M16.23 13.75L13.75 16.23L10.25 16.23L7.77 13.75L7.77 10.25L10.25 7.77L13.75 7.77L16.23 10.25Z\"/><path class=\"a\" fill=\"currentColor\" stroke=\"none\" d=\"M13.92 12.8L12.8 13.92L11.2 13.92L10.08 12.8L10.08 11.2L11.2 10.08L12.8 10.08L13.92 11.2Z\"/><path d=\"M18.51 12L21.85 15.63M16.6 16.6L16.4 21.54M12 18.51L8.37 21.85M7.4 16.6L2.46 16.4M5.49 12L2.15 8.37M7.4 7.4L7.6 2.46M12 5.49L15.63 2.15M16.6 7.4L21.54 7.6\"/>","moon":"<path d=\"M20 14.5L15.66 18.77L9.57 18.74L5.26 14.43L5.23 8.34L9.5 4L7.33 9.25L9.5 14.5L14.75 16.67L20 14.5Z\"/>","sunset":"<path d=\"M3 17L21 17M7 21L17 21M6 17L7.76 12.76L12 11L16.24 12.76L18 17M12 4L12 7M4.9 8.9L6.3 10.3M19.1 8.9L17.7 10.3\"/>","contrast":"<path d=\"M20.65 15.58L15.58 20.65L8.42 20.65L3.35 15.58L3.35 8.42L8.42 3.35L15.58 3.35L20.65 8.42Z\"/><path d=\"M12 3L12 21M12 8L19.5 8M12 12L21 12M12 16L19.5 16\"/>","wifi":"<path d=\"M2 9L12 5.18L22 9M5 12.5L12 9.64L19 12.5M8.5 16L12 14.57L15.5 16\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M12 18.25L13.5 19.75L12 21.25L10.5 19.75Z\"/>","wifi-off":"<path d=\"M2 9L6.5 6.2M10.5 5.1L22 9M5 12.5L9 10.2M15.5 10.7L19 12.5M8.5 16L12 14.57L15.5 16M3 3L21 21\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M12 18.25L13.5 19.75L12 21.25L10.5 19.75Z\"/>","cloud":"<path d=\"M7 18L3.39 16.71L1.75 13.25L3.04 9.64L6.5 8L10.08 4.49L15.08 4.92L18 9L21.11 10.49L22.25 13.75L20.76 16.86L17.5 18Z\"/>","cloud-off":"<path d=\"M3 3L21 21M7 7.6L3.32 9.12L1.8 12.8L3.32 16.48L7 18L17 18M10.4 5.3L14.96 5.58L18 9L20.74 10.64L21.7 13.68L20.4 16.6\"/>","battery":"<path d=\"M3.25 7L17.75 7L19 8.25L19 15.75L17.75 17L3.25 17L2 15.75L2 8.25Z\"/><path d=\"M22 11L22 13M6 10L6 14M10 10L10 14\"/>","bluetooth":"<path d=\"M7 7L17 17L12 21L12 3L17 7L7 17\"/>","smartphone":"<path d=\"M8.5 2L15.5 2L18 4.5L18 19.5L15.5 22L8.5 22L6 19.5L6 4.5Z\"/><path d=\"M11 18L13 18\"/>","desktop":"<path d=\"M3.25 4L20.75 4L22 5.25L22 15.75L20.75 17L3.25 17L2 15.75L2 5.25Z\"/><path d=\"M8 21L16 21M12 17L12 21\"/>","qr":"<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\"/><path d=\"M14 14L17 14L17 17L14 17ZM18 18L21 18L21 21L18 21Z\"/>","language":"<path d=\"M4 5L13 5M8.5 3L8.5 5M6 5L7.81 9.31L11.5 12.5M11 5L8.88 9.56L4.5 13M13 21L17 11L21 21M14.5 17.5L19.5 17.5\"/>","accessibility":"<path d=\"M13.44 5.1L12.6 5.94L11.4 5.94L10.56 5.1L10.56 3.9L11.4 3.06L12.6 3.06L13.44 3.9Z\"/><path d=\"M5 8L12 9L19 8M12 9L12 14L9 21M12 14L15 21\"/>","book":"<path d=\"M2 5L9 5L11.12 5.88L12 8L12 20L11.41 18.59L10 18L2 18ZM22 5L15 5L12.88 5.88L12 8L12 20L12.59 18.59L14 18L22 18Z\"/>","story":"<path d=\"M6 3L16 3L17.41 3.59L18 5L18 19L17.41 20.41L16 21L6 21ZM6 3L6 21M10 8L14 8M10 12L14 12\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M9 15.6L10.4 17L9 18.4L7.6 17Z\"/>","notebook":"<path d=\"M6.25 3L17.75 3L19 4.25L19 19.75L17.75 21L6.25 21L5 19.75L5 4.25Z\"/><path d=\"M9 3L9 21M12 8L16 8M12 12L16 12\"/>","lightbulb":"<path d=\"M9 18L15 18M10 21L14 21M12 3L7.5 4.99L6 9.67L8.5 13.9L9.23 14.79L9.5 15.9L9.5 16L14.5 16L14.5 15.9L14.78 14.79L15.5 13.9L18 9.67L16.5 4.99L12 3Z\"/>","flask":"<path d=\"M9 3L15 3M10 3L10 9L4 19L5.3 21L18.7 21L20 19L14 9L14 3M6.5 15L17.5 15\"/>","palette":"<path d=\"M12 3L5.64 5.64L3 12L5.64 18.36L12 21L13.16 20.5L13.5 19.4L12.9 17.95L12.3 16.5L12.83 15.38L14.1 15L17 15L19.83 13.83L21 11L19.78 6.97L16.56 4.1L12 3Z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M7.5 9.1L9.4 11L7.5 12.9L5.6 11Z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M10 5.1L11.9 7L10 8.9L8.1 7Z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M15 5.1L16.9 7L15 8.9L13.1 7Z\"/>","type":"<path d=\"M5 6L5 4L19 4L19 6M12 4L12 20M9 20L15 20\"/>","ruler":"<path d=\"M3 16L16 3L21 8L8 21ZM7 12L9 14M10 9L12 11M13 6L15 8\"/>","checker":"<path d=\"M4 4h16v16H4z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M4 20l4-8 4 8 4-8 4 8z\"/>","wave":"<path d=\"M1.85 20L4.1 15.05L6.08 11L7.699999999999999 15.95L8.15 20M6.75 20L10.5 11.75L13.8 5L16.5 13.25L17.25 20M15.85 20L18.1 15.05L20.08 11L21.7 15.95L22.15 20M2 21h20\"/>","sun-card":"<path d=\"M8.2 2.5L15.8 2.5L17 3.7L17 20.3L15.8 21.5L8.2 21.5L7 20.3L7 3.7Z\"/><path fill=\"currentColor\" stroke=\"none\" d=\"M12 4.5L13.1 5.6L12 6.7L10.9 5.6Z\"/><path class=\"a\" fill=\"currentColor\" stroke=\"none\" d=\"M13.54 14.14L12.64 15.04L11.36 15.04L10.46 14.14L10.46 12.86L11.36 11.96L12.64 11.96L13.54 12.86Z\"/><path d=\"M14.73 13.5L15.92 15.5M13.36 15.86L12.23 17.89M10.64 15.86L8.31 15.9M9.27 13.5L8.08 11.5M10.64 11.14L11.77 9.11M13.36 11.14L15.69 11.1\"/>","house-crack":"<path d=\"M3 11L12 4L21 11M5 9.5L5 21L19 21L19 9.5M12 21L10.5 17L12.5 14.5L11 11\"/>","hard-hat":"<path d=\"M3 18L21 18M4 18L4 16L6.34 10.34L12 8L17.66 10.34L20 16L20 18M10 8.3L10 6L10.59 4.59L12 4L13.41 4.59L14 6L14 8.3M8 9.5L8 14M16 9.5L16 14\"/>","hammer":"<path d=\"M14.5 5.5L18.5 9.5M12 8L16 4L20 8L16 12M13.5 9.5L4.5 18.5L6.5 20.5L15.5 11.5\"/>","clipboard":"<path d=\"M7.5 4L16.5 4L19 6.5L19 18.5L16.5 21L7.5 21L5 18.5L5 6.5Z\"/><path d=\"M10.25 2.5L13.75 2.5L15 3.75L15 4.25L13.75 5.5L10.25 5.5L9 4.25L9 3.75Z\"/><path d=\"M9 11L15 11M9 15L13 15\"/>","checklist":"<path d=\"M4 6L5.5 7.5L8 5M4 12L5.5 13.5L8 11M4 18L5.5 19.5L8 17M11 6.5L20 6.5M11 12.5L20 12.5M11 18.5L20 18.5\"/>","sync":"<path d=\"M20 11L17.27 5.3L11.25 3.36L5.7 6.4L4 8M4 4L4 8L8 8M4 13L6.73 18.7L12.75 20.64L18.3 17.6L20 16M20 20L20 16L16 16\"/>","key":"<path d=\"M11.84 16.59L9.59 18.84L6.41 18.84L4.16 16.59L4.16 13.41L6.41 11.16L9.59 11.16L11.84 13.41Z\"/><path d=\"M11 12L19.5 3.5M16.5 6.5L19 9M14 9L16 11\"/>","hand-heart":"<path d=\"M3 14L6 14L9.5 16.5L13.5 16.5L13.5 19.5L9 19.5M13.5 19.5L18.8 17.2L20.2 20L14 22.5L6 22.5L3 21M15.5 11.5L13.25 9.88L11 6L11.31 4.26L12.75 3.25L14.49 3.56L15.5 5L16.51 3.56L18.25 3.25L19.69 4.26L20 6L17.75 9.88L15.5 11.5Z\"/>","signature":"<path d=\"M3 17L5 12.89L7 9.44L9 8L9.7 10.07L9.3 13.93L10 16L12.44 14L14.5 12L15 13.5L15.5 15L17.25 14.25L19 13.5M3 21L21 21\"/>","sparkle":"<path d=\"M12 3L13.8 8.2L19 10L13.8 11.8L12 17L10.2 11.8L5 10L10.2 8.2ZM18.5 15.5L19.2 17.3L21 18L19.2 18.7L18.5 20.5L17.8 18.7L16 18L17.8 17.3Z\"/>","form":"<path d=\"M6.5 3L17.5 3L20 5.5L20 18.5L17.5 21L6.5 21L4 18.5L4 5.5Z\"/><path d=\"M8 8L16 8M8 12L16 12M8 16L12 16\"/>","gps-fix":"<path d=\"M17.77 14.39L14.39 17.77L9.61 17.77L6.23 14.39L6.23 9.61L9.61 6.23L14.39 6.23L17.77 9.61Z\"/><path d=\"M13.92 12.8L12.8 13.92L11.2 13.92L10.08 12.8L10.08 11.2L11.2 10.08L12.8 10.08L13.92 11.2Z\"/><path d=\"M12 2L12 6M12 18L12 22M2 12L6 12M18 12L22 12\"/>","blade":"<path d=\"M10 14L20 4M7.5 11.5L12.5 16.5M8.8 15.2L4 20\"/>","tsuba":"<path d=\"M20.84 15.66L15.66 20.84L8.34 20.84L3.16 15.66L3.16 8.34L8.34 3.16L15.66 3.16L20.84 8.34Z\"/><path d=\"M16.71 12L18.77 15.45M14.36 16.08L12.4 19.59M9.64 16.08L5.63 16.14M7.29 12L5.23 8.55M9.64 7.92L11.6 4.41M14.36 7.92L18.37 7.86\"/><path class=\"a\" fill=\"currentColor\" stroke=\"none\" d=\"M13.54 12.64L12.64 13.54L11.36 13.54L10.46 12.64L10.46 11.36L11.36 10.46L12.64 10.46L13.54 11.36Z\"/>","flame":"<path d=\"M12 21.5L5.5 16l1-6.5 2.5 3L10.5 6 13.5 2.5l1 5 3-1.5-.5 4.5 2.5 1.5-1 4.5z\"/><path class=\"a\" fill=\"currentColor\" stroke=\"none\" d=\"M12 21.5L9 18l1.5-3.5 1.5 1.5 1-3 2 5z\"/>","water":"<path d=\"M2 16L4.88 14.69L7 11.5L9.75 7.81L14 6L17.3 7.25L18.5 10L17.56 12.25L15.5 13L13.79 12.38L13.2 11M2 20.5L4.5 19.75L7 19L9.5 19.75L12 20.5L14.5 19.75L17 19L19.5 19.75L22 20.5\"/>"}};
/*! Nirmal Design System 0.8.0 — behaviour layer. One classic script, no dependencies. */
(function (global) {
  'use strict';
  var ICONS = {"menu":"<path d=\"M4 6h16M4 12h16M4 18h16\"/>","close":"<path d=\"M6 6l12 12M18 6L6 18\"/>","arrow-left":"<path d=\"M19 12H5M11 6l-6 6 6 6\"/>","arrow-right":"<path d=\"M5 12h14M13 6l6 6-6 6\"/>","arrow-up":"<path d=\"M12 19V5M6 11l6-6 6 6\"/>","arrow-down":"<path d=\"M12 5v14M6 13l6 6 6-6\"/>","chevron-left":"<path d=\"M15 6l-6 6 6 6\"/>","chevron-right":"<path d=\"M9 6l6 6-6 6\"/>","chevron-up":"<path d=\"M6 15l6-6 6 6\"/>","chevron-down":"<path d=\"M6 9l6 6 6-6\"/>","external":"<path d=\"M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5\"/>","home":"<path d=\"M4 10.5L12 4l8 6.5V20H4zM10 20v-6h4v6\"/>","more-horizontal":"<circle cx=\"6\" cy=\"12\" r=\"1\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"18\" cy=\"12\" r=\"1\"/>","more-vertical":"<circle cx=\"12\" cy=\"6\" r=\"1\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"12\" cy=\"18\" r=\"1\"/>","sidebar":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"1\"/><path d=\"M9 4v16\"/>","grid":"<rect x=\"4\" y=\"4\" width=\"6\" height=\"6\"/><rect x=\"14\" y=\"4\" width=\"6\" height=\"6\"/><rect x=\"4\" y=\"14\" width=\"6\" height=\"6\"/><rect x=\"14\" y=\"14\" width=\"6\" height=\"6\"/>","layout":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"1\"/><path d=\"M3 9h18M9 9v12\"/>","plus":"<path d=\"M12 5v14M5 12h14\"/>","minus":"<path d=\"M5 12h14\"/>","check":"<path d=\"M5 12.5l4.5 4.5L19 7\"/>","search":"<circle cx=\"11\" cy=\"11\" r=\"6\"/><path d=\"M20 20l-4.5-4.5\"/>","filter":"<path d=\"M4 6h16M7 12h10M10 18h4\"/>","sort":"<path d=\"M7 4v16M4 17l3 3 3-3M17 20V4M14 7l3-3 3 3\"/>","edit":"<path d=\"M4 20h4L19 9l-4-4L4 16zM13 7l4 4\"/>","trash":"<path d=\"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6\"/>","copy":"<rect x=\"8\" y=\"8\" width=\"12\" height=\"12\" rx=\"1\"/><path d=\"M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3\"/>","download":"<path d=\"M12 4v11M7 10l5 5 5-5M4 20h16\"/>","upload":"<path d=\"M12 15V4M7 9l5-5 5 5M4 20h16\"/>","share":"<circle cx=\"18\" cy=\"5\" r=\"2.5\"/><circle cx=\"6\" cy=\"12\" r=\"2.5\"/><circle cx=\"18\" cy=\"19\" r=\"2.5\"/><path d=\"M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4\"/>","link":"<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>","refresh":"<path d=\"M4 12a8 8 0 0 1 13.7-5.6L20 9M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6L4 15M4 20v-5h5\"/>","undo":"<path d=\"M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3\"/>","redo":"<path d=\"M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3\"/>","save":"<path d=\"M4 4h12l4 4v12H4zM8 4v5h7V4M8 20v-6h8v6\"/>","send":"<path d=\"M21 3L10 14M21 3l-7 18-4-7-7-4z\"/>","settings":"<path d=\"M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1\"/><circle cx=\"15\" cy=\"6\" r=\"2\"/><circle cx=\"9\" cy=\"12\" r=\"2\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/>","logout":"<path d=\"M10 4H5v16h5M14 8l4 4-4 4M18 12H9\"/>","login":"<path d=\"M14 4h5v16h-5M10 8l4 4-4 4M14 12H4\"/>","expand":"<path d=\"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5\"/>","collapse":"<path d=\"M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5\"/>","drag":"<circle cx=\"9\" cy=\"6\" r=\"1\"/><circle cx=\"15\" cy=\"6\" r=\"1\"/><circle cx=\"9\" cy=\"12\" r=\"1\"/><circle cx=\"15\" cy=\"12\" r=\"1\"/><circle cx=\"9\" cy=\"18\" r=\"1\"/><circle cx=\"15\" cy=\"18\" r=\"1\"/>","info":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v6M12 7v1\"/>","warning":"<path d=\"M12 3L2 20h20zM12 10v4M12 17v1\"/>","error":"<path d=\"M8 3h8l5 5v8l-5 5H8l-5-5V8zM12 8v5M12 16v1\"/>","success":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8 12l3 3 5-6\"/>","help":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17v1\"/>","bell":"<path d=\"M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4\"/>","bell-off":"<path d=\"M6 16v-5a6 6 0 0 1 9-5.2M18 11v5l2 2H8M10 21h4M3 3l18 18\"/>","lock":"<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"1\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/>","unlock":"<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"1\"/><path d=\"M8 11V8a4 4 0 0 1 7.5-2\"/>","eye":"<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","eye-off":"<path d=\"M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3 3.9M6.6 6.6C3.7 8.4 2 12 2 12s3.5 7 10 7a10 10 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2\"/>","shield":"<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/>","mail":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"1\"/><path d=\"M3 7l9 6 9-6\"/>","chat":"<path d=\"M4 5h16v11H9l-5 4z\"/>","phone":"<path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z\"/>","user":"<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21a8 8 0 0 1 16 0\"/>","users":"<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2 20a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M18 13.5a7 7 0 0 1 4 6.5\"/>","image":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"1\"/><circle cx=\"8.5\" cy=\"9.5\" r=\"1.5\"/><path d=\"M21 16l-5-5-9 9\"/>","file":"<path d=\"M6 3h8l5 5v13H6zM14 3v5h5\"/>","folder":"<path d=\"M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z\"/>","calendar":"<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"1\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/>","clock":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 7v5l3 2\"/>","bookmark":"<path d=\"M6 3h12v18l-6-4-6 4z\"/>","tag":"<path d=\"M3 3h8l10 10-8 8L3 11z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"1.5\"/>","star":"<path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z\"/>","heart":"<path d=\"M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z\"/>","quote":"<path d=\"M4 18v-6a5 5 0 0 1 5-5M4 12h5v6H4zM14 18v-6a5 5 0 0 1 5-5M14 12h5v6h-5z\"/>","flag":"<path d=\"M5 21V4M5 4h12l-2 4 2 4H5\"/>","play":"<path d=\"M7 4l13 8-13 8z\"/>","pause":"<rect x=\"6\" y=\"4\" width=\"4\" height=\"16\"/><rect x=\"14\" y=\"4\" width=\"4\" height=\"16\"/>","stop":"<rect x=\"5\" y=\"5\" width=\"14\" height=\"14\" rx=\"1\"/>","skip-forward":"<path d=\"M5 5l10 7-10 7zM19 5v14\"/>","volume":"<path d=\"M4 9h4l5-4v14l-5-4H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12\"/>","mute":"<path d=\"M4 9h4l5-4v14l-5-4H4zM16 9l6 6M22 9l-6 6\"/>","mic":"<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\"/>","camera":"<path d=\"M3 8a1 1 0 0 1 1-1h3l2-3h6l2 3h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/>","video":"<rect x=\"3\" y=\"6\" width=\"13\" height=\"12\" rx=\"1\"/><path d=\"M16 10l5-3v10l-5-3\"/>","map":"<path d=\"M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14\"/>","map-pin":"<path d=\"M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z\"/><circle cx=\"12\" cy=\"9.5\" r=\"2.5\"/>","compass":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M15.5 8.5l-2 5-5 2 2-5z\"/>","navigation":"<path d=\"M12 3l7 18-7-4-7 4z\"/>","route":"<circle cx=\"6\" cy=\"18\" r=\"2\"/><circle cx=\"18\" cy=\"6\" r=\"2\"/><path d=\"M8 18h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8\"/>","globe":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z\"/>","layers":"<path d=\"M12 3l9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5\"/>","locate":"<circle cx=\"12\" cy=\"12\" r=\"7\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3\"/>","walk":"<circle cx=\"13\" cy=\"4.5\" r=\"1.5\"/><path d=\"M9 21l3-7 3 3v4M7 12l3-4h4l2 4h3M12 14l1-6\"/>","building":"<path d=\"M4 21V5l8-2v18M12 8l8 2v11M3 21h18M7 9h2M7 13h2M7 17h2M15 13h2M15 17h2\"/>","anchor":"<ellipse cx=\"12\" cy=\"18\" rx=\"8\" ry=\"3\"/><path d=\"M12 15V8\"/><circle cx=\"12\" cy=\"5.5\" r=\"2.5\"/>","headset":"<path d=\"M2 10a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-4l-2-3h-4l-2 3H4a2 2 0 0 1-2-2z\"/>","hand":"<path d=\"M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4.5a1.5 1.5 0 0 1 3 0V11M14 10.5V6a1.5 1.5 0 0 1 3 0v8a7 7 0 0 1-7 7c-2.5 0-4-1.2-5.5-3L3 15a1.5 1.5 0 0 1 2.3-2L8 15.5\"/>","pinch":"<path d=\"M5 20c0-6 3-11 9-12M19 20c0-4-2-7-5-8\"/><circle cx=\"14\" cy=\"9\" r=\"1.5\"/>","gaze":"<path d=\"M2 10s3-5 8-5 8 5 8 5-3 5-8 5-8-5-8-5z\"/><circle cx=\"10\" cy=\"10\" r=\"2\"/><path d=\"M14 14l7 7\"/>","cube":"<path d=\"M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9\"/>","scan":"<path d=\"M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M4 12h16\"/>","window-spatial":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M9 20h6\"/>","ornament":"<rect x=\"3\" y=\"3\" width=\"18\" height=\"11\" rx=\"2\"/><rect x=\"7\" y=\"17\" width=\"10\" height=\"4\" rx=\"2\"/>","recenter":"<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4\"/>","distance":"<path d=\"M3 12h18M3 8v8M21 8v8M7 10l-2 2 2 2M17 10l2 2-2 2\"/>","portal":"<ellipse cx=\"12\" cy=\"12\" rx=\"7\" ry=\"9\"/><ellipse cx=\"12\" cy=\"12\" rx=\"3\" ry=\"5\"/>","plane":"<path d=\"M3 16l4-8h14l-4 8zM10 8l-4 8M15 8l-4 8\"/>","controller":"<path d=\"M7 8h10a5 5 0 0 1 4.9 6l-.7 3.4a2 2 0 0 1-3.5.8L15 16H9l-2.7 2.2a2 2 0 0 1-3.5-.8L2.1 14A5 5 0 0 1 7 8zM7 11v3M5.5 12.5h3M16 11.5v.01M18 13.5v.01\"/>","haptic":"<rect x=\"8\" y=\"4\" width=\"8\" height=\"16\" rx=\"1\"/><path d=\"M4 8v8M20 8v8\"/>","chart-bar":"<path d=\"M5 20v-8M11 20V5M17 20v-5M3 20h18\"/>","chart-line":"<path d=\"M3 20h18M3 20V4M6 15l4-5 4 3 6-7\"/>","chart-pie":"<path d=\"M12 3a9 9 0 1 0 9 9h-9zM15 3.5A9 9 0 0 1 20.5 9H15z\"/>","table":"<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"1\"/><path d=\"M3 10h18M3 15h18M9 4v16\"/>","database":"<ellipse cx=\"12\" cy=\"6\" rx=\"8\" ry=\"3\"/><path d=\"M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3\"/>","trend-up":"<path d=\"M3 17l6-6 4 4 8-8M15 7h6v6\"/>","trend-down":"<path d=\"M3 7l6 6 4-4 8 8M15 17h6v-6\"/>","activity":"<path d=\"M3 12h4l3-8 4 16 3-8h4\"/>","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>","moon":"<path d=\"M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z\"/>","sunset":"<path d=\"M3 17h18M7 21h10M6 17a6 6 0 0 1 12 0M12 4v3M4.9 8.9l1.4 1.4M19.1 8.9l-1.4 1.4\"/>","contrast":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3v18M12 8h7.5M12 12h9M12 16h7.5\"/>","wifi":"<path d=\"M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5v.5\"/>","wifi-off":"<path d=\"M2 9a15 15 0 0 1 4.5-2.8M10.5 5.1A15 15 0 0 1 22 9M5 12.5a10 10 0 0 1 4-2.3M15.5 10.7a10 10 0 0 1 3.5 1.8M8.5 16a5 5 0 0 1 7 0M12 19.5v.5M3 3l18 18\"/>","cloud":"<path d=\"M7 18a5 5 0 0 1-.5-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z\"/>","cloud-off":"<path d=\"M3 3l18 18M7 7.6A5 5 0 0 0 7 18h10M10.4 5.3A6 6 0 0 1 18 9a4.5 4.5 0 0 1 2.4 7.6\"/>","battery":"<rect x=\"2\" y=\"7\" width=\"17\" height=\"10\" rx=\"1\"/><path d=\"M22 11v2M6 10v4M10 10v4\"/>","bluetooth":"<path d=\"M7 7l10 10-5 4V3l5 4L7 17\"/>","smartphone":"<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>","desktop":"<rect x=\"2\" y=\"4\" width=\"20\" height=\"13\" rx=\"1\"/><path d=\"M8 21h8M12 17v4\"/>","qr":"<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\"/><path d=\"M14 14h3v3h-3zM18 18h3v3h-3z\"/>","language":"<path d=\"M4 5h9M8.5 3v2M6 5c.5 3 2.5 6 5.5 7.5M11 5c-.5 3-3 6.5-6.5 8M13 21l4-10 4 10M14.5 17.5h5\"/>","accessibility":"<circle cx=\"12\" cy=\"4.5\" r=\"1.5\"/><path d=\"M5 8l7 1 7-1M12 9v5l-3 7M12 14l3 7\"/>","book":"<path d=\"M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z\"/>","story":"<path d=\"M6 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6zM6 3v18M10 8h4M10 12h4\"/><circle cx=\"9\" cy=\"17\" r=\"0.5\"/>","notebook":"<rect x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"1\"/><path d=\"M9 3v18M12 8h4M12 12h4\"/>","lightbulb":"<path d=\"M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z\"/>","flask":"<path d=\"M9 3h6M10 3v6l-6 10a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3M6.5 15h11\"/>","palette":"<path d=\"M12 3a9 9 0 0 0 0 18c1.1 0 1.5-.8 1.5-1.6 0-1.3-1.2-1.6-1.2-2.9 0-1 .8-1.5 1.8-1.5H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z\"/><circle cx=\"7.5\" cy=\"11\" r=\"1\"/><circle cx=\"10\" cy=\"7\" r=\"1\"/><circle cx=\"15\" cy=\"7\" r=\"1\"/>","type":"<path d=\"M5 6V4h14v2M12 4v16M9 20h6\"/>","ruler":"<path d=\"M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l2 2M13 6l2 2\"/>","checker":"<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\"/><path d=\"M4 12h8V4M12 20v-8h8\"/>","wave":"<path d=\"M3 12c2-3.5 4-3.5 6 0s4 3.5 6 0 4-3.5 6 0\"/>","sun-card":"<rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"1\"/><circle cx=\"12\" cy=\"5.5\" r=\"0.6\"/><circle cx=\"12\" cy=\"13.5\" r=\"2.5\"/><path d=\"M12 8.5v1.5M12 17v1.5M8.5 13.5H10M14 13.5h1.5\"/>","house-crack":"<path d=\"M3 11l9-7 9 7M5 9.5V21h14V9.5M12 21l-1.5-4 2-2.5-1.5-3.5\"/>","hard-hat":"<path d=\"M3 18h18M4 18v-2a8 8 0 0 1 16 0v2M10 8.3V6a2 2 0 0 1 4 0v2.3M8 9.5V14M16 9.5V14\"/>","hammer":"<path d=\"M14.5 5.5l4 4M12 8l4-4 4 4-4 4M13.5 9.5l-9 9a1.4 1.4 0 0 0 2 2l9-9\"/>","clipboard":"<rect x=\"5\" y=\"4\" width=\"14\" height=\"17\" rx=\"2\"/><rect x=\"9\" y=\"2.5\" width=\"6\" height=\"3\" rx=\"1\"/><path d=\"M9 11h6M9 15h4\"/>","checklist":"<path d=\"M4 6l1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17M11 6.5h9M11 12.5h9M11 18.5h9\"/>","sync":"<path d=\"M20 11a8 8 0 0 0-14.3-4.6L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.6L20 16M20 20v-4h-4\"/>","key":"<circle cx=\"8\" cy=\"15\" r=\"4\"/><path d=\"M11 12l8.5-8.5M16.5 6.5l2.5 2.5M14 9l2 2\"/>","hand-heart":"<path d=\"M3 14h3l3.5 2.5h4a1.5 1.5 0 0 1 0 3H9M13.5 19.5l5.3-2.3a1.6 1.6 0 0 1 1.4 2.8L14 22.5H6L3 21M15.5 11.5S11 9 11 6a2.2 2.2 0 0 1 4.5-1A2.2 2.2 0 0 1 20 6c0 3-4.5 5.5-4.5 5.5z\"/>","signature":"<path d=\"M3 17c2-4 4-9 6-9s-1 8 1 8 3-4 4.5-4-.5 3 1 3 2-1.5 3.5-1.5M3 21h18\"/>","sparkle":"<path d=\"M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z\"/>","form":"<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><path d=\"M8 8h8M8 12h8M8 16h4\"/>","gps-fix":"<circle cx=\"12\" cy=\"12\" r=\"6\"/><circle cx=\"12\" cy=\"12\" r=\"2\"/><path d=\"M12 2v4M12 18v4M2 12h4M18 12h4\"/>","blade":"<path d=\"M10 14L20 4M7.5 11.5l5 5M8.8 15.2L4 20\"/>","tsuba":"<path d=\"M12 3l7.8 4.5v9L12 21l-7.8-4.5v-9zM12 9v6\"/><circle cx=\"8.5\" cy=\"12\" r=\"0.6\"/><circle cx=\"15.5\" cy=\"12\" r=\"0.6\"/>","flame":"<path d=\"M12 21c-3.9 0-7-2.8-7-6.5 0-2.6 1.5-4.4 3-5.5.2 1.7 1 2.8 2.2 3.3C10 9 11 5.5 13.5 3c.5 3 2.5 4.3 4 6.3 1 1.3 1.5 3 1.5 4.7 0 4-3.1 7-7 7zM12 21c-1.7 0-3-1.3-3-3 0-1.5 1.2-2.3 2-3.5.8 1.2 4 2 4 3.5 0 1.7-1.3 3-3 3z\"/>","water":"<path d=\"M2 16c2.5 0 3.5-2 5-4.5S10.5 6 14 6c2.8 0 4.5 2 4.5 4s-1.5 3-3 3-2.3-1-2.3-2M2 20.5c2 0 3-1.5 5-1.5s3 1.5 5 1.5 3-1.5 5-1.5 3 1.5 5 1.5\"/>"};
var ILLICONS = {"anchor-lock":{"label":"Anchor locked in place","svg":"<ellipse cx=\"32\" cy=\"50\" rx=\"22\" ry=\"7\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M32 49V22\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/><circle cx=\"32\" cy=\"16\" r=\"8\" fill=\"{p}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"48\" cy=\"12\" r=\"4\" fill=\"{a}\"/>"},"story":{"label":"Story or chapter","svg":"<path d=\"M6 14h20a6 6 0 0 1 6 6v32a4 4 0 0 0-4-4H6z\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M58 14H38a6 6 0 0 0-6 6v32a4 4 0 0 1 4-4h22z\" fill=\"{s}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"40\" y=\"22\" width=\"6\" height=\"6\" fill=\"{p}\"/><rect x=\"46\" y=\"28\" width=\"6\" height=\"6\" fill=\"{p}\"/><path d=\"M12 24h12M12 31h12M12 38h8\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/>"},"walk-route":{"label":"Walking route between story points","svg":"<path d=\"M12 52c0-10 14-8 14-18s-12-10-12-18\" fill=\"none\" stroke=\"{p}\" stroke-width=\"3\" stroke-dasharray=\"1 7\" stroke-linecap=\"round\"/><circle cx=\"12\" cy=\"52\" r=\"5\" fill=\"{s}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M44 46s-10-8.6-10-16a10 10 0 0 1 20 0c0 7.4-10 16-10 16z\" fill=\"{p}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"44\" cy=\"30\" r=\"3.5\" fill=\"{s}\"/><circle cx=\"14\" cy=\"14\" r=\"4\" fill=\"{a}\"/>"},"headset":{"label":"Headset or mixed reality session","svg":"<path d=\"M6 26a6 6 0 0 1 6-6h40a6 6 0 0 1 6 6v12a6 6 0 0 1-6 6H42l-5-7h-10l-5 7H12a6 6 0 0 1-6-6z\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"13\" y=\"26\" width=\"14\" height=\"8\" rx=\"3\" fill=\"{p}\"/><rect x=\"37\" y=\"26\" width=\"14\" height=\"8\" rx=\"3\" fill=\"{p}\"/><circle cx=\"52\" cy=\"12\" r=\"4\" fill=\"{a}\"/>"},"layers":{"label":"Map layers","svg":"<path d=\"M32 40L6 28l26-12 26 12z\" fill=\"{p}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M6 36l26 12 26-12\" fill=\"none\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M6 44l26 12 26-12\" fill=\"none\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},"camera-ar":{"label":"Point your camera to see AR content","svg":"<rect x=\"16\" y=\"4\" width=\"32\" height=\"56\" rx=\"6\" fill=\"{s}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M22 20v-6h6M36 14h6v6M42 38v6h-6M28 44h-6v-6\" fill=\"none\" stroke=\"{p}\" stroke-width=\"3\" stroke-linecap=\"square\"/><path d=\"M32 24l7 4v8l-7 4-7-4v-8z\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},"offline":{"label":"You are offline","svg":"<path d=\"M18 46a12 12 0 0 1-1-24 16 16 0 0 1 30 4 10 10 0 0 1-1 20z\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M10 10l44 44\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},"success":{"label":"Done, it worked","svg":"<circle cx=\"32\" cy=\"32\" r=\"24\" fill=\"{p}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M21 33l8 8 15-17\" fill=\"none\" stroke=\"{s}\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"52\" cy=\"12\" r=\"5\" fill=\"{a}\"/>"},"attention":{"label":"Needs your attention","svg":"<path d=\"M32 6L4 56h56z\" fill=\"{w}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M32 24v14M32 46v1\" stroke=\"{k}\" stroke-width=\"5\" stroke-linecap=\"round\"/>"},"search-empty":{"label":"Nothing found","svg":"<circle cx=\"27\" cy=\"27\" r=\"17\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M40 40l16 16\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"5\"/><path d=\"M20 27h14\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},"upload":{"label":"Upload files","svg":"<rect x=\"8\" y=\"30\" width=\"48\" height=\"26\" rx=\"4\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M32 42V8M20 20L32 8l12 12\" fill=\"none\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke=\"{p}\" stroke-width=\"4\"/>"},"community":{"label":"People and collaborators","svg":"<circle cx=\"22\" cy=\"22\" r=\"9\" fill=\"{p}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M6 54a16 16 0 0 1 32 0z\" fill=\"{p}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"44\" cy=\"24\" r=\"8\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M34 54a14 14 0 0 1 26 0z\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},"research":{"label":"Research or experiment","svg":"<path d=\"M24 6h16M26 6v18L10 52a3 3 0 0 0 2.6 4.5h38.8A3 3 0 0 0 54 52L38 24V6\" fill=\"{s}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M16 42h32l5 9a3 3 0 0 1-2.6 4.5H13.6A3 3 0 0 1 11 51z\" fill=\"{p}\"/><circle cx=\"36\" cy=\"34\" r=\"3\" fill=\"{a}\"/>"},"privacy":{"label":"Privacy and safety","svg":"<path d=\"M32 6l22 8v16c0 14-10 22-22 26C20 52 10 44 10 30V14z\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"22\" y=\"28\" width=\"20\" height=\"16\" rx=\"3\" fill=\"{p}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26 28v-4a6 6 0 0 1 12 0v4\" fill=\"none\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},"notification":{"label":"Notification","svg":"<path d=\"M14 42V30a18 18 0 0 1 36 0v12l4 6H10z\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M26 54h12\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"48\" cy=\"14\" r=\"6\" fill=\"{a}\"/>"},"event":{"label":"Scheduled walk or event","svg":"<rect x=\"8\" y=\"12\" width=\"48\" height=\"44\" rx=\"4\" fill=\"{s}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M8 24h48\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M20 6v12M44 6v12\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"16\" y=\"32\" width=\"8\" height=\"8\" fill=\"{p}\"/><rect x=\"28\" y=\"32\" width=\"8\" height=\"8\" fill=\"{p2}\"/><rect x=\"40\" y=\"32\" width=\"8\" height=\"8\" fill=\"{p}\"/><rect x=\"16\" y=\"44\" width=\"8\" height=\"6\" fill=\"{p2}\"/>"},"accessibility":{"label":"Accessibility options","svg":"<circle cx=\"32\" cy=\"32\" r=\"26\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"32\" cy=\"17\" r=\"4\" fill=\"{k}\"/><path d=\"M16 25l16 3 16-3M32 28v10l-7 14M32 38l7 14\" fill=\"none\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},"language":{"label":"Language: English and Nepali","svg":"<rect x=\"4\" y=\"8\" width=\"34\" height=\"30\" rx=\"4\" fill=\"{p}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"21\" y=\"30\" text-anchor=\"middle\" font-family=\"Mukta, sans-serif\" font-size=\"18\" font-weight=\"700\" fill=\"{s}\">नेपा</text><rect x=\"26\" y=\"26\" width=\"34\" height=\"30\" rx=\"4\" fill=\"{s}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"43\" y=\"48\" text-anchor=\"middle\" font-family=\"Hanken Grotesk, sans-serif\" font-size=\"17\" font-weight=\"800\" fill=\"{k}\">EN</text>"},"spatial-window":{"label":"Spatial window placed in the room","svg":"<path d=\"M4 54l14-10h28l14 10z\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"8\" width=\"36\" height=\"28\" rx=\"5\" fill=\"{s}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M24 42h16\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"20\" y=\"14\" width=\"10\" height=\"10\" fill=\"{p}\"/><path d=\"M34 16h10M34 22h7\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},"settings":{"label":"Settings and preferences","svg":"<rect x=\"6\" y=\"12\" width=\"52\" height=\"10\" rx=\"5\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"40\" cy=\"17\" r=\"7\" fill=\"{p}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"6\" y=\"40\" width=\"52\" height=\"10\" rx=\"5\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"22\" cy=\"45\" r=\"7\" fill=\"{s}\" stroke=\"{k}\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"}};
var ILLUSTRATIONS = {"empty-stories":{"label":"No stories yet: an open book waiting on the patterned floor","svg":"<rect width=\"320\" height=\"240\" fill=\"{b}\"/>{F:40,176,240,32,16}<circle cx=\"246\" cy=\"70\" r=\"30\" fill=\"{a}\"/><path d=\"M72 160V84h60a16 16 0 0 1 16 16v68a12 12 0 0 0-12-8z\" fill=\"{s}\" stroke=\"{k}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M248 160V84h-68a16 16 0 0 0-16 16v68a12 12 0 0 1 12-8z\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M88 104h40M88 120h40M88 136h24\" stroke=\"{k}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},"no-results":{"label":"Nothing matched: a lens over an empty map","svg":"<rect width=\"320\" height=\"240\" fill=\"{b}\"/><rect x=\"40\" y=\"40\" width=\"200\" height=\"150\" rx=\"10\" fill=\"{s}\" stroke=\"{k}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M40 90h200M40 140h200M106 40v150M172 40v150\" stroke=\"{e}\" stroke-width=\"2\"/><circle cx=\"190\" cy=\"120\" r=\"46\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M223 153l46 46\" stroke=\"{k}\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M172 120h36\" stroke=\"{k}\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},"offline":{"label":"Offline: the cloud is cut, your work is kept on the device","svg":"<rect width=\"320\" height=\"240\" fill=\"{b}\"/>{F:0,208,320,32,16}<path d=\"M96 160a40 40 0 0 1-4-80 52 52 0 0 1 100 12 34 34 0 0 1-2 68z\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M64 48l188 160\" stroke=\"{k}\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"212\" y=\"120\" width=\"56\" height=\"80\" rx=\"8\" fill=\"{s}\" stroke=\"{k}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"224\" y=\"136\" width=\"32\" height=\"8\" fill=\"{p}\"/><rect x=\"224\" y=\"152\" width=\"20\" height=\"8\" fill=\"{p}\"/>"},"anchor-lost":{"label":"Could not place the anchor: the ground could not be read","svg":"<rect width=\"320\" height=\"240\" fill=\"{b}\"/><ellipse cx=\"160\" cy=\"190\" rx=\"110\" ry=\"24\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"14 12\"/><g transform=\"rotate(-18 160 140)\"><path d=\"M160 186V96\" stroke=\"{k}\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"160\" cy=\"80\" r=\"22\" fill=\"{p}\" stroke=\"{k}\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><circle cx=\"250\" cy=\"58\" r=\"20\" fill=\"{a}\"/><path d=\"M58 70h40M70 92h28\" stroke=\"{k}\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},"success":{"label":"Done: the sun rises over the pattern","svg":"<rect width=\"320\" height=\"240\" fill=\"{b}\"/>{F:0,176,320,64,16}<circle cx=\"160\" cy=\"120\" r=\"64\" fill=\"{a}\"/><circle cx=\"160\" cy=\"120\" r=\"64\" fill=\"none\" stroke=\"{s}\" stroke-width=\"8\"/><path d=\"M128 122l22 22 40-46\" fill=\"none\" stroke=\"{s}\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},"walk-onboarding":{"label":"Hold your phone up and walk to the pin to open the next chapter","svg":"<rect width=\"320\" height=\"240\" fill=\"{b}\"/><path d=\"M0 200l100-60h120l100 60z\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M160 140v60\" stroke=\"{e}\" stroke-width=\"3\" stroke-dasharray=\"6 10\"/><rect x=\"112\" y=\"24\" width=\"96\" height=\"168\" rx=\"14\" fill=\"{s}\" stroke=\"{k}\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M128 120l32-20h0l32 20\" fill=\"none\" stroke=\"{e}\" stroke-width=\"3\"/><path d=\"M160 112s-22-19-22-35a22 22 0 0 1 44 0c0 16-22 35-22 35z\" fill=\"{p}\" stroke=\"{k}\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"160\" cy=\"77\" r=\"8\" fill=\"{s}\"/><circle cx=\"160\" cy=\"150\" r=\"6\" fill=\"{a}\"/><path d=\"M128 40h24\" stroke=\"{k}\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>"},"spatial-onboarding":{"label":"Look around: windows float in your room and follow your gaze","svg":"<rect width=\"320\" height=\"240\" fill=\"{b}\"/><path d=\"M0 240l60-70h200l60 70z\" fill=\"{p2}\"/><path d=\"M60 170L0 240M260 170l60 70M110 170L84 240M160 170v70M210 170l26 70M30 205h260\" stroke=\"{e}\" stroke-width=\"2\"/><rect x=\"70\" y=\"34\" width=\"180\" height=\"112\" rx=\"16\" fill=\"{s}\" stroke=\"{k}\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>{F:88,54,48,48,12}<path d=\"M156 62h70M156 82h52M156 102h62\" stroke=\"{k}\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"130\" y=\"154\" width=\"60\" height=\"8\" rx=\"4\" fill=\"{k}\"/><circle cx=\"270\" cy=\"40\" r=\"14\" fill=\"{a}\"/>"},"location-permission":{"label":"Allow location so stories can appear where they happened","svg":"<rect width=\"320\" height=\"240\" fill=\"{b}\"/><circle cx=\"160\" cy=\"132\" r=\"88\" fill=\"none\" stroke=\"{e}\" stroke-width=\"3\"/><circle cx=\"160\" cy=\"132\" r=\"56\" fill=\"none\" stroke=\"{e}\" stroke-width=\"3\"/><circle cx=\"160\" cy=\"132\" r=\"24\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M160 128s-30-26-30-48a30 30 0 0 1 60 0c0 22-30 48-30 48z\" fill=\"{p}\" stroke=\"{k}\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"160\" cy=\"80\" r=\"11\" fill=\"{s}\"/><circle cx=\"252\" cy=\"52\" r=\"12\" fill=\"{a}\"/>"},"welcome":{"label":"Welcome: mountains, a patterned field and the sun","svg":"<rect width=\"320\" height=\"240\" fill=\"{b}\"/><circle cx=\"214\" cy=\"84\" r=\"40\" fill=\"{a}\"/><path d=\"M0 176l70-92 44 52 52-80 74 102 34-34 46 52v24H0z\" fill=\"{p2}\" stroke=\"{k}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M152 72l14-16 18 26\" fill=\"none\" stroke=\"{k}\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>{F:0,192,320,48,16}"}};

  var doc = global.document;
  var root = doc.documentElement;
  var MODES = ['day', 'night', 'evening', 'bright'];
  var store = {
    get: function (k) { try { return global.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { global.localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  function cssVar(name, el) { return getComputedStyle(el || root).getPropertyValue(name).trim(); }
  function $all(sel, scope) { return Array.prototype.slice.call((scope || doc).querySelectorAll(sel)); }
  function emit(el, name, detail) { el.dispatchEvent(new CustomEvent(name, { bubbles: true, detail: detail })); }
  function once(el, key) { if (el['__nds' + key]) return false; el['__nds' + key] = true; return true; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- icons ---------- */
  // A theme may redraw any icon (NDS.theme.icons); the shared drawing is the fallback.
  function iconBody(name) { var t = (NDS.theme || {}).icons; return (t && t[name]) || ICONS[name]; }
  function icon(name, cls, label) {
    var body = iconBody(name);
    if (!body) return '';
    var a11y = label ? ' role="img" aria-label="' + esc(label) + '"' : ' aria-hidden="true" focusable="false"';
    return '<svg class="nds-icon' + (cls ? ' ' + cls : '') + '" data-nds-i="' + esc(name) + '" viewBox="0 0 24 24"' + a11y + '>' + body + '</svg>';
  }
  // after a theme switch, redraw icons already on the page
  function repaintIcons(scope) { $all('svg[data-nds-i]', scope).forEach(function (s) { var b = iconBody(s.getAttribute('data-nds-i')); if (b) s.innerHTML = b; }); }
  function renderIcons(scope) {
    $all('i[data-nds-icon]', scope).forEach(function (i) {
      var html = icon(i.getAttribute('data-nds-icon'), i.className, i.getAttribute('aria-label'));
      if (!html) return;
      var tpl = doc.createElement('template');
      tpl.innerHTML = html;
      var svg = tpl.content.firstChild;
      if (i.getAttribute('style')) svg.setAttribute('style', i.getAttribute('style'));
      i.replaceWith(svg);
    });
  }

  /* ---------- token-painted art: logo, illicons, illustrations ---------- */
  var PH = { p: 'primary', p2: 'primary-subtle', a: 'accent', a2: 'accent-subtle', k: 'text', m: 'text-muted', s: 'surface', b: 'bg', h: 'highlight', e: 'border-subtle', pa: 'pattern-a', pb: 'pattern-b', i: 'info', w: 'warning' };
  function paint(tpl) { return tpl.replace(/\{(p2|a2|pa|pb|[pakmsbheiw])\}/g, function (_, k) { return 'var(--nds-' + PH[k] + ')'; }); }
  // {F:x,y,w,h,s}: a floor of the theme's pattern, scaled so one tile spans two cells of s.
  var floorSeq = 0;
  function floors(tpl) {
    var P = (NDS.theme || {}).pattern, defs = '';
    var body = tpl.replace(/\{F:([\d.,]+)\}/g, function (_, args) {
      var a = args.split(',').map(Number), box = 'x="' + a[0] + '" y="' + a[1] + '" width="' + a[2] + '" height="' + a[3] + '"';
      if (!P || !P.svg) return '<rect ' + box + ' fill="{pb}"/>';
      var tw = P.w || P.tile, th = P.h || P.tile, k = 2 * a[4] / tw, id = 'nds-floor-' + (++floorSeq);
      defs += '<pattern id="' + id + '" patternUnits="userSpaceOnUse" x="' + a[0] + '" y="' + a[1] + '" width="' + +(tw * k).toFixed(3) + '" height="' + +(th * k).toFixed(3) + '"><g transform="scale(' + +k.toFixed(5) + ')">' + P.svg.replace(/\{a\}/g, '{pa}').replace(/\{b\}/g, '{pb}') + '</g></pattern>';
      return '<rect ' + box + ' fill="url(#' + id + ')"/>';
    });
    return (defs ? '<defs>' + defs + '</defs>' : '') + body;
  }
  function renderArt(scope) {
    var theme = NDS.theme || {};
    $all('[data-nds-logo]', scope).forEach(function (el) {
      if (!once(el, 'logo') || !theme.logo) return;
      var size = parseFloat(el.getAttribute('data-size')) || 40;
      var sunR = size < 24 ? 6 : 4.5;
      el.classList.add('nds-logo');
      el.style.setProperty('--nds-logo-size', size + 'px');
      if (!el.hasAttribute('role')) el.setAttribute('role', 'img');
      if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', 'Nirmal');
      el.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true">' + (theme.logo.tile || '<rect class="tile" width="64" height="64" rx="' + theme.logo.tileRx + '"/>') + theme.logo.marks + theme.logo.n + theme.logo.sun.replace('{sunR}', sunR) + '</svg>' + (el.hasAttribute('data-lockup') ? '<span class="nds-logo__word" aria-hidden="true">Nirmal</span>' : '');
    });
    $all('[data-nds-illicon]', scope).forEach(function (el) {
      var def = ILLICONS[el.getAttribute('data-nds-illicon')];
      if (!def || !once(el, 'illicon')) return;
      el.innerHTML = '<svg viewBox="0 0 64 64" role="img" aria-label="' + esc(el.getAttribute('aria-label') || def.label) + '">' + paint(def.svg) + '</svg>';
    });
    $all('[data-nds-illustration]', scope).forEach(function (el) {
      var def = ILLUSTRATIONS[el.getAttribute('data-nds-illustration')];
      if (!def || !once(el, 'illustration')) return;
      el.innerHTML = '<svg viewBox="0 0 320 240" role="img" aria-label="' + esc(el.getAttribute('aria-label') || def.label) + '">' + paint(floors(def.svg)) + '</svg>';
    });
  }

  /* ---------- modes: day, night, evening, bright, auto ---------- */
  var follow = { on: false, timer: null, mqs: [] };
  var mode = {
    list: MODES.slice(),
    get: function (target) { return (target || root).getAttribute('data-theme') || 'day'; },
    resolve: function (opts) {
      opts = opts || {};
      var mm = global.matchMedia ? function (q) { return global.matchMedia(q).matches; } : function () { return false; };
      if (mm('(prefers-contrast: more)') || mm('(forced-colors: active)')) return 'bright';
      if (opts.lux != null && opts.lux > 10000) return 'bright';
      var useTime = opts.time != null ? opts.time : store.get('nds-follow-time') === '1';
      if (useTime) {
        var h = (opts.now || new Date()).getHours();
        var sunset = opts.sunset != null ? opts.sunset : 18;
        if (h >= 21 || h < 6) return 'night';
        if (h >= sunset) return 'evening';
        return 'day';
      }
      return mm('(prefers-color-scheme: dark)') ? 'night' : 'day';
    },
    set: function (m, opts) {
      opts = opts || {};
      var target = opts.target || root;
      if (m === 'auto') { mode.follow(opts); }
      else {
        if (MODES.indexOf(m) < 0) throw new Error('Unknown mode ' + m);
        if (target === root) mode.unfollow();
        target.setAttribute('data-theme', m);
      }
      if (opts.persist !== false && target === root) store.set('nds-mode', m);
      syncSwitches(m);
      emit(target, 'nds:modechange', { mode: mode.get(target), choice: m });
      return m;
    },
    follow: function (opts) {
      opts = opts || {};
      mode.unfollow();
      follow.on = true;
      if (opts.time != null) store.set('nds-follow-time', opts.time ? '1' : '0');
      var apply = function () { root.setAttribute('data-theme', mode.resolve(opts)); emit(root, 'nds:modechange', { mode: mode.get(), choice: 'auto' }); };
      apply();
      if (global.matchMedia) ['(prefers-color-scheme: dark)', '(prefers-contrast: more)'].forEach(function (q) { var mq = global.matchMedia(q); var fn = function () { apply(); }; mq.addEventListener && mq.addEventListener('change', fn); follow.mqs.push([mq, fn]); });
      follow.timer = setInterval(apply, 5 * 60 * 1000);
      if (opts.light && 'AmbientLightSensor' in global) {
        try { var s = new global.AmbientLightSensor(); s.addEventListener('reading', function () { opts.lux = s.illuminance; apply(); }); s.start(); } catch (e) { /* permission denied */ }
      }
    },
    unfollow: function () { follow.on = false; clearInterval(follow.timer); follow.mqs.forEach(function (p) { p[0].removeEventListener && p[0].removeEventListener('change', p[1]); }); follow.mqs = []; },
    restore: function () { var saved = store.get('nds-mode'); if (saved) mode.set(saved, { persist: false }); return saved; }
  };
  function radioEnabled(b) { return !b.disabled && b.getAttribute('aria-disabled') !== 'true'; }
  function radioTabStop(items) {
    return items.find(function (b) { return radioEnabled(b) && b.getAttribute('aria-checked') === 'true'; }) || items.find(radioEnabled);
  }
  function syncSwitches(choice) {
    $all('[data-nds-mode-switch]').forEach(function (g) {
      var buttons = $all('[data-mode]', g);
      buttons.forEach(function (b) { b.setAttribute('aria-checked', String(b.getAttribute('data-mode') === choice)); });
      var radios = buttons.filter(function (b) { return b.matches('button[role="radio"]'); });
      var active = radioTabStop(radios);
      radios.forEach(function (b) { b.tabIndex = b === active ? 0 : -1; });
    });
  }

  /* ---------- haptics ---------- */
  var haptics = {
    get enabled() { return store.get('nds-haptics') !== '0'; },
    set enabled(v) { store.set('nds-haptics', v ? '1' : '0'); },
    pattern: function (name) { var v = cssVar('--nds-haptic-' + name); return v ? v.split(/\s+/).map(Number) : null; }
  };
  function haptic(name) {
    if (!haptics.enabled || !global.navigator || !global.navigator.vibrate) return false;
    var p = haptics.pattern(name);
    return p ? global.navigator.vibrate(p) : false;
  }

  /* ---------- toast ---------- */
  function toast(o) {
    o = typeof o === 'string' ? { title: o } : (o || {});
    var region = doc.querySelector('.nds-toast-region');
    if (!region) { region = doc.createElement('div'); region.className = 'nds-toast-region'; region.setAttribute('role', 'status'); region.setAttribute('aria-live', 'polite'); doc.body.appendChild(region); }
    var t = doc.createElement('div');
    t.className = 'nds-toast nds-toast--' + (o.tone || 'neutral');
    t.innerHTML = '<span class="nds-toast__sun" aria-hidden="true"></span><div class="nds-toast__body"><p class="nds-toast__title">' + esc(o.title || '') + '</p>' + (o.body ? '<p>' + esc(o.body) + '</p>' : '') + '</div>' + (o.action ? '<button type="button" class="nds-toast__action">' + esc(o.action) + '</button>' : '');
    region.appendChild(t);
    if (o.tone === 'success') haptic('success');
    var remaining = o.duration || 5000, start = Date.now(), timer;
    var leave = function () { t.classList.add('is-leaving'); setTimeout(function () { t.remove(); }, 240); };
    var run = function () { start = Date.now(); timer = setTimeout(leave, remaining); };
    var pause = function () { clearTimeout(timer); remaining -= Date.now() - start; };
    t.addEventListener('mouseenter', pause); t.addEventListener('mouseleave', run);
    t.addEventListener('focusin', pause); t.addEventListener('focusout', run);
    var btn = t.querySelector('.nds-toast__action');
    if (btn) btn.addEventListener('click', function () { if (o.onAction) o.onAction(); leave(); });
    run();
    return { close: leave, el: t };
  }

  /* ---------- widgets ---------- */
  function wireTabs(scope) {
    $all('[data-nds-tabs]', scope).forEach(function (w) {
      if (!once(w, 'tabs')) return;
      var tabs = $all('[role="tab"]', w);
      var select = function (tab, focus) {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
          var p = doc.getElementById(t.getAttribute('aria-controls')); if (p) p.hidden = !on;
        });
        if (focus) tab.focus();
        emit(w, 'nds:change', { tab: tab.id });
      };
      tabs.forEach(function (t, i) {
        t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1;
        t.addEventListener('click', function () { select(t); });
        t.addEventListener('keydown', function (e) {
          var k = e.key, n = tabs.length, j = null;
          if (k === 'ArrowRight') j = (i + 1) % n; else if (k === 'ArrowLeft') j = (i - 1 + n) % n; else if (k === 'Home') j = 0; else if (k === 'End') j = n - 1;
          if (j != null) { e.preventDefault(); select(tabs[j], true); }
        });
      });
    });
  }
  function wireRadios(scope) {
    $all('[role="radiogroup"]', scope).forEach(function (g) {
      var items = $all('button[role="radio"]', g);
      if (!items.length || !once(g, 'radios')) return;
      var active = radioTabStop(items);
      var pick = function (b, focus) {
        if (!radioEnabled(b)) return;
        items.forEach(function (x) { var on = x === b; x.setAttribute('aria-checked', String(on)); x.tabIndex = on ? 0 : -1; });
        if (focus) b.focus();
        haptic('select');
        if (g.hasAttribute('data-nds-mode-switch')) mode.set(b.getAttribute('data-mode'));
        emit(g, 'nds:change', { value: b.getAttribute('data-mode') || b.value || b.textContent.trim() });
      };
      items.forEach(function (b) {
        b.tabIndex = b === active ? 0 : -1;
        b.addEventListener('click', function (e) { if (!radioEnabled(b)) { e.preventDefault(); return; } pick(b); });
        b.addEventListener('keydown', function (e) {
          var choices = items.filter(radioEnabled), n = choices.length, i = choices.indexOf(b), j = null;
          if (!n) return;
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') j = (i + 1) % n; else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') j = i < 0 ? n - 1 : (i - 1 + n) % n;
          if (j != null) { e.preventDefault(); pick(choices[j], true); }
        });
      });
    });
  }
  function wireMenus(scope) {
    $all('[data-nds-menu]', scope).forEach(function (m) {
      if (!once(m, 'menu')) return;
      var btn = m.querySelector('[aria-haspopup]'), list = m.querySelector('[role="menu"]');
      if (!btn || !list) return;
      var items = function () { return $all('[role^="menuitem"]', list); };
      var close = function (focusBtn) { list.hidden = true; btn.setAttribute('aria-expanded', 'false'); if (focusBtn) btn.focus(); };
      var open = function (first) { list.hidden = false; btn.setAttribute('aria-expanded', 'true'); var it = items(); if (it.length) (first === 'last' ? it[it.length - 1] : it[0]).focus(); };
      btn.addEventListener('click', function () { list.hidden ? open() : close(); });
      btn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); open(); } else if (e.key === 'ArrowUp') { e.preventDefault(); open('last'); } });
      list.addEventListener('keydown', function (e) {
        var it = items(), i = it.indexOf(doc.activeElement);
        if (e.key === 'Escape') { e.preventDefault(); close(true); }
        else if (e.key === 'ArrowDown') { e.preventDefault(); it[(i + 1) % it.length].focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); it[(i - 1 + it.length) % it.length].focus(); }
        else if (e.key === 'Tab') close();
        else if (e.key.length === 1) { var hit = it.filter(function (x) { return x.textContent.trim().toLowerCase().indexOf(e.key.toLowerCase()) === 0; })[0]; if (hit) hit.focus(); }
      });
      list.addEventListener('click', function (e) { if (e.target.closest('[role^="menuitem"]')) close(true); });
      doc.addEventListener('click', function (e) { if (!m.contains(e.target)) close(); });
    });
  }
  function wireDialogs(scope) {
    $all('[data-nds-open]', scope).forEach(function (b) {
      if (!once(b, 'open')) return;
      b.addEventListener('click', function () {
        var d = doc.getElementById(b.getAttribute('data-nds-open'));
        if (d && d.showModal) { d.showModal(); d.__ndsReturn = b; }
      });
    });
    $all('dialog.nds-dialog, dialog.nds-sheet', scope).forEach(function (d) {
      if (!once(d, 'dialog')) return;
      d.addEventListener('click', function (e) {
        if (e.target.closest('[data-nds-close]')) d.close();
        else if (e.target === d) { var r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); }
      });
      d.addEventListener('close', function () { if (d.__ndsReturn) d.__ndsReturn.focus(); });
    });
  }
  function wireSmall(scope) {
    $all('[data-nds-toggle]', scope).forEach(function (b) {
      if (!once(b, 'toggle')) return;
      b.addEventListener('click', function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); emit(b, 'nds:change', { pressed: on }); });
    });
    $all('[data-nds-haptic]', scope).forEach(function (el) {
      if (!once(el, 'haptic')) return;
      el.addEventListener(el.matches('input') ? 'change' : 'click', function () { haptic(el.getAttribute('data-nds-haptic')); });
    });
    $all('[data-nds-toast]', scope).forEach(function (b) {
      if (!once(b, 'toastbtn')) return;
      b.addEventListener('click', function () { var o = {}; try { o = JSON.parse(b.getAttribute('data-nds-toast') || '{}'); } catch (e) { o = { title: b.getAttribute('data-nds-toast') }; } toast(o); });
    });
    $all('input[data-indeterminate]', scope).forEach(function (i) { i.indeterminate = true; });
    $all('[data-nds-slider]', scope).forEach(function (s) {
      if (!once(s, 'slider')) return;
      var out = s.id ? doc.querySelector('output[for="' + s.id + '"]') : null;
      var last = s.value;
      var sync = function () {
        var pct = (s.value - (s.min || 0)) / ((s.max || 100) - (s.min || 0)) * 100;
        s.style.setProperty('--nds-fill', pct + '%');
        if (out) out.textContent = s.value + (out.getAttribute('data-unit') || '');
        if (s.value !== last) { haptic('select'); last = s.value; }
      };
      s.addEventListener('input', sync); sync();
    });
    $all('textarea[data-nds-count]', scope).forEach(function (t) {
      if (!once(t, 'count')) return;
      var c = doc.getElementById((t.getAttribute('aria-describedby') || '').split(' ').filter(function (id) { var el = doc.getElementById(id); return el && el.hasAttribute('data-nds-counter'); })[0]);
      var sync = function () { if (c) c.textContent = t.value.length + ' / ' + t.maxLength; };
      t.addEventListener('input', sync); sync();
    });
    $all('[data-nds-search]', scope).forEach(function (s) {
      if (!once(s, 'search')) return;
      var input = s.querySelector('input'), clear = s.querySelector('.nds-search__clear');
      if (input && !input.placeholder) input.placeholder = ' ';
      if (clear) clear.addEventListener('click', function () { input.value = ''; input.focus(); emit(input, 'input'); });
      doc.addEventListener('keydown', function (e) { if (e.key === '/' && !/input|textarea|select/i.test(doc.activeElement.tagName) && !doc.activeElement.isContentEditable) { e.preventDefault(); input.focus(); } });
    });
    // Records: select-all for a DataTable, reveal for a SecretField, drawing for a SignatureCapture.
    $all('input[data-nds-select-all]', scope).forEach(function (all) {
      if (!once(all, 'selectall')) return;
      var table = all.closest('table'); if (!table) return;
      var rows = function () { return $all('tbody input[type="checkbox"]:not(:disabled)', table); };
      var sync = function () {
        var r = rows(), on = r.filter(function (c) { return c.checked; }).length;
        all.checked = on > 0 && on === r.length; all.indeterminate = on > 0 && on < r.length;
        r.forEach(function (c) { var tr = c.closest('tr'); if (tr) tr.setAttribute('aria-selected', String(c.checked)); });
        emit(table, 'nds:select', { count: on });
      };
      all.addEventListener('change', function () { rows().forEach(function (c) { c.checked = all.checked; }); sync(); });
      table.addEventListener('change', function (e) { if (e.target !== all && e.target.matches('tbody input[type="checkbox"]')) sync(); });
      sync();
    });
    $all('[data-nds-reveal]', scope).forEach(function (b) {
      if (!once(b, 'reveal')) return;
      var input = doc.getElementById(b.getAttribute('aria-controls')); if (!input) return;
      b.addEventListener('click', function () {
        var show = input.type === 'password'; input.type = show ? 'text' : 'password';
        b.setAttribute('aria-pressed', String(show)); b.setAttribute('aria-label', show ? 'Hide key' : 'Show key');
        var i = b.querySelector('svg[data-nds-i]'); if (i) { i.setAttribute('data-nds-i', show ? 'eye-off' : 'eye'); repaintIcons(b); }
      });
    });
    $all('[data-nds-signature]', scope).forEach(function (w) {
      if (!once(w, 'signature')) return;
      var cv = w.querySelector('canvas'); if (!cv || !cv.getContext) return;
      var ctx = cv.getContext('2d'), down = false, inked = false;
      var pos = function (e) { var r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
      cv.addEventListener('pointerdown', function (e) { down = true; cv.setPointerCapture(e.pointerId); var p = pos(e); ctx.lineWidth = 2.5; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = cssVar('--nds-text', cv) || '#000'; ctx.beginPath(); ctx.moveTo(p[0], p[1]); });
      cv.addEventListener('pointermove', function (e) { if (!down) return; var p = pos(e); ctx.lineTo(p[0], p[1]); ctx.stroke(); inked = true; });
      ['pointerup', 'pointercancel'].forEach(function (ev) { cv.addEventListener(ev, function () { if (down && inked) emit(w, 'nds:signature', { signed: true }); down = false; }); });
      var clear = w.querySelector('[data-nds-signature-clear]');
      if (clear) clear.addEventListener('click', function () { ctx.clearRect(0, 0, cv.width, cv.height); inked = false; emit(w, 'nds:signature', { signed: false }); });
    });
    $all('[data-nds-dropzone]', scope).forEach(function (z) {
      if (!once(z, 'drop')) return;
      ['dragenter', 'dragover'].forEach(function (ev) { z.addEventListener(ev, function () { z.classList.add('is-dragover'); }); });
      ['dragleave', 'drop'].forEach(function (ev) { z.addEventListener(ev, function () { z.classList.remove('is-dragover'); }); });
    });
    $all('[popovertarget]', scope).forEach(function (b) {
      if (!once(b, 'pop') || 'popover' in HTMLElement.prototype) return;
      b.addEventListener('click', function () { var p = doc.getElementById(b.getAttribute('popovertarget')); if (p) p.style.display = p.style.display === 'flex' ? 'none' : 'flex'; });
    });
  }

  /* ---------- calendar ---------- */
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DOW = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function fmt(d) { return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear(); }
  function wireCalendars(scope) {
    $all('[data-nds-calendar]', scope).forEach(function (c) {
      if (!once(c, 'cal')) return;
      var start = parseInt(c.getAttribute('data-week-start') || '0', 10);
      var val = c.getAttribute('data-value') ? new Date(c.getAttribute('data-value') + 'T00:00:00') : new Date();
      var view = new Date(val.getFullYear(), val.getMonth(), 1);
      var today = iso(new Date());
      c.setAttribute('role', 'group');
      var draw = function (focusIso) {
        var first = (view.getDay() - start + 7) % 7;
        var days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
        var html = '<div class="nds-calendar__head"><button type="button" class="nds-icon-btn nds-icon-btn--sm" data-step="-1" aria-label="Previous month">' + icon('chevron-left') + '</button><span aria-live="polite">' + ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][view.getMonth()] + ' ' + view.getFullYear() + '</span><button type="button" class="nds-icon-btn nds-icon-btn--sm" data-step="1" aria-label="Next month">' + icon('chevron-right') + '</button></div><div class="nds-calendar__grid">';
        for (var i = 0; i < 7; i++) html += '<span class="nds-calendar__dow" aria-hidden="true">' + DOW[(i + start) % 7] + '</span>';
        for (var b = 0; b < first; b++) html += '<span></span>';
        for (var d = 1; d <= days; d++) {
          var dt = new Date(view.getFullYear(), view.getMonth(), d), k = iso(dt), sel = k === iso(val);
          html += '<button type="button" class="nds-calendar__day" data-date="' + k + '" aria-label="' + fmt(dt) + '"' + ' aria-pressed="' + sel + '"' + (k === today ? ' aria-current="date"' : '') + ' tabindex="' + (sel ? 0 : -1) + '">' + d + '</button>';
        }
        c.innerHTML = html + '</div>';
        if (!c.querySelector('[tabindex="0"]')) { var f = c.querySelector('.nds-calendar__day'); if (f) f.tabIndex = 0; }
        if (focusIso) { var t = c.querySelector('[data-date="' + focusIso + '"]'); if (t) { t.tabIndex = 0; t.focus(); } }
      };
      c.addEventListener('click', function (e) {
        var step = e.target.closest('[data-step]');
        if (step) { view.setMonth(view.getMonth() + parseInt(step.getAttribute('data-step'), 10)); draw(); return; }
        var day = e.target.closest('[data-date]');
        if (day) {
          val = new Date(day.getAttribute('data-date') + 'T00:00:00'); draw(iso(val));
          var input = c.getAttribute('data-for') && doc.getElementById(c.getAttribute('data-for'));
          if (input) input.value = fmt(val);
          haptic('select'); emit(c, 'nds:change', { value: iso(val) });
        }
      });
      c.addEventListener('keydown', function (e) {
        var day = e.target.closest('[data-date]'); if (!day) return;
        var map = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
        if (!(e.key in map)) return;
        e.preventDefault();
        var dt = new Date(day.getAttribute('data-date') + 'T00:00:00'); dt.setDate(dt.getDate() + map[e.key]);
        if (dt.getMonth() !== view.getMonth()) view = new Date(dt.getFullYear(), dt.getMonth(), 1);
        draw(iso(dt));
      });
      draw();
    });
  }

  /* ---------- charts (src/js/charts.js) ---------- */
  /* Charts of the Nirmal Design System: inline SVG, no dependencies.
 * The build puts this function inside nds.js and also ships it alone as dist/charts.js, so an app
 * that has its own component library can use the charts without the rest.
 * getStyle() returns the theme's chart hooks: { marker, bar, fill, area, rowColors }. */
function createCharts(global, getStyle) {
  var doc = global.document;
  var HEAT = [8, 18, 28, 38, 48]; // percent of series 1 over the surface; nds-text stays at 4.5:1 or more on each
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function niceMax(v) { if (v <= 0) return 1; var p = Math.pow(10, Math.floor(Math.log10(v))), n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p; }
  function num(v) { if (v == null) return '–'; return Math.abs(v) >= 1000 ? (v / 1000).toFixed(v >= 10000 ? 0 : 1) + 'k' : (Math.round(v * 100) / 100).toString(); }
  function hue(i) { return 'var(--nds-chart-' + (i < 5 ? i + 1 : 'other') + ')'; }
  function sum(list) { return list.reduce(function (a, v) { return a + (v || 0); }, 0); }
  function roundedBar(x, y, w, h, r, horizontal) {
    r = Math.max(0, Math.min(r, (horizontal ? h : w) / 2, horizontal ? w : h));
    if (horizontal) return 'M' + x + ' ' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) + 'V' + (y + h - r) + 'Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - r) + ' ' + (y + h) + 'H' + x + 'Z';
    return 'M' + x + ' ' + (y + h) + 'V' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ' ' + y + ' ' + (x + w) + ' ' + (y + r) + 'V' + (y + h) + 'Z';
  }
  function style() { return getStyle() || {}; }
  function bladeBar(x, y, w, h, horizontal) {
    if (horizontal) { var c1 = Math.min(h * 0.8, w * 0.4); return 'M' + x + ' ' + y + 'H' + (x + w) + 'L' + (x + w - c1) + ' ' + (y + h) + 'H' + x + 'Z'; }
    var c = Math.min(w * 0.7, h * 0.4);
    return 'M' + x + ' ' + (y + h) + 'V' + (y + c) + 'L' + (x + w) + ' ' + y + 'V' + (y + h) + 'Z';
  }
  function barPath(x, y, w, h, r, horizontal) { return style().bar === 'blade' ? bladeBar(x, y, w, h, horizontal) : roundedBar(x, y, w, h, r, horizontal); }
  // Optional colour hooks: fill = 'gradient' paints bars and areas with a fade of their series colour,
  // area = true fills under lines, rowColors = true gives each row of a one-series hbar its own colour.
  var seq = 0;
  function gradDefs(uid, n, horizontal) {
    var d = '<defs>';
    for (var i = 0; i < n; i++) {
      var c = hue(i);
      d += '<linearGradient id="' + uid + '-b' + i + '" x1="0" y1="0" x2="' + (horizontal ? 1 : 0) + '" y2="' + (horizontal ? 0 : 1) + '">' +
        (horizontal ? '<stop offset="0" style="stop-color:' + c + ';stop-opacity:.78"/><stop offset="1" style="stop-color:' + c + '"/>'
                    : '<stop offset="0" style="stop-color:' + c + '"/><stop offset="1" style="stop-color:' + c + ';stop-opacity:.78"/>') + '</linearGradient>' +
        '<linearGradient id="' + uid + '-a' + i + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:' + c + ';stop-opacity:.32"/><stop offset="1" style="stop-color:' + c + ';stop-opacity:0"/></linearGradient>';
    }
    return d + '</defs>';
  }
  function barFill(uid, i) { return i < 5 && style().fill === 'gradient' ? 'url(#' + uid + '-b' + i + ')' : hue(i); }
  function marker(x, y, fill) {
    if (style().marker === 'diamond') return '<path class="marker" d="M' + x + ' ' + (y - 6) + 'l6 6-6 6-6-6z" fill="' + fill + '"/>';
    return '<circle class="marker" cx="' + x + '" cy="' + y + '" r="4.5" fill="' + fill + '"/>';
  }
  function text(x, y, s, anchor, cls, css) {
    return '<text' + (cls ? ' class="' + cls + '"' : '') + ' x="' + x + '" y="' + y + '"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + (css ? ' style="' + css + '"' : '') + '>' + esc(s) + '</text>';
  }
  /** Row names on the left: as wide as they need, but never more than a third of a narrow chart. */
  function rowNames(labels, W) {
    var pad = Math.min(180, Math.max(90, W * 0.36), Math.max.apply(null, labels.map(function (l) { return String(l).length; }).concat(0)) * 7 + 12);
    var room = Math.floor((pad - 12) / 6.6);
    return { pad: pad, short: labels.map(function (l) { l = String(l); return l.length > room + 1 ? l.slice(0, Math.max(1, room - 1)) + '…' : l; }) };
  }

  /* Each type returns { svg, H, hits }. A hit is an invisible target with the rows its tooltip shows. */
  var TYPES = {
    hbar: function (c) {
      var rowH = 34, n = rowNames(c.labels, c.W), padL = n.pad, padR = 56, H = c.labels.length * rowH + 24, svg = '', hits = [], t;
      var max = niceMax(Math.max.apply(null, c.series[0].values.concat(0))), x = function (v) { return padL + v / max * (c.W - padL - padR); };
      svg += '<g class="grid">'; for (t = 0; t <= 4; t++) svg += '<line x1="' + x(max * t / 4) + '" x2="' + x(max * t / 4) + '" y1="0" y2="' + (H - 24) + '"/>'; svg += '</g><g class="axis">';
      for (t = 0; t <= 4; t++) svg += text(x(max * t / 4), H - 6, c.axis(max * t / 4), 'middle'); svg += '</g>';
      c.labels.forEach(function (l, i) {
        var y = i * rowH + 6, v = c.series[0].values[i], bw = Math.max(0, x(v || 0) - padL);
        svg += text(padL - 8, y + 15, n.short[i], 'end', 'direct-label', 'font-weight:500');
        if (v != null) svg += '<path class="bar" d="' + barPath(padL, y, bw, 20, 4, true) + '" fill="' + barFill(c.uid, c.cs.rowColors && c.series.length === 1 ? i % 5 : 0) + '"/>';
        svg += text(padL + bw + 6, y + 15, c.fmt(v), null, 'direct-label');
        hits.push({ x: padL, y: y - 6, w: Math.max(bw, 24), h: rowH, i: i, s: [0] });
      });
      return { svg: svg, H: H, hits: hits };
    },
    /* Parts of a whole, one bar per row. percent: every bar is the whole and the axis runs to 100%. */
    stack: function (c) {
      var rowH = 34, n = rowNames(c.labels, c.W), padL = n.pad, padR = 56, H = c.labels.length * rowH + 24, svg = '', hits = [], t;
      var totals = c.labels.map(function (_, i) { return sum(c.series.map(function (s) { return s.values[i]; })); });
      var max = c.percent ? 100 : niceMax(Math.max.apply(null, totals.concat(0))), iw = c.W - padL - padR;
      svg += '<g class="grid">'; for (t = 0; t <= 4; t++) svg += '<line x1="' + (padL + iw * t / 4) + '" x2="' + (padL + iw * t / 4) + '" y1="0" y2="' + (H - 24) + '"/>'; svg += '</g><g class="axis">';
      for (t = 0; t <= 4; t++) svg += text(padL + iw * t / 4, H - 6, c.percent ? 25 * t + '%' : c.axis(max * t / 4), 'middle'); svg += '</g>';
      c.labels.forEach(function (l, i) {
        var y = i * rowH + 6, x = padL, scale = c.percent ? (totals[i] ? iw / totals[i] : 0) : iw / max, last = -1;
        c.series.forEach(function (s, si) { if (s.values[i] > 0) last = si; });
        svg += text(padL - 8, y + 15, n.short[i], 'end', 'direct-label', 'font-weight:500');
        c.series.forEach(function (s, si) {
          var w = (s.values[i] || 0) * scale; if (w <= 0) return;
          var gap = si === last ? 0 : Math.min(2, w / 2);
          svg += '<path class="part" d="' + (si === last ? barPath(x, y, w, 20, 4, true) : 'M' + x + ' ' + y + 'h' + (w - gap) + 'v20h-' + (w - gap) + 'z') + '" fill="' + c.paint(si) + '"/>';
          x += w;
        });
        svg += text(x + 6, y + 15, totals[i] || !c.series.some(function (s) { return s.values[i] == null; }) ? c.fmt(totals[i]) : c.empty, null, 'direct-label');
        hits.push({ x: padL, y: y - 6, w: Math.max(x - padL, 24), h: rowH, i: i, s: c.series.map(function (_, k) { return k; }), total: totals[i] });
      });
      return { svg: svg, H: H, hits: hits };
    },
    /* Ordered steps, each a part of the one before: the number and its share of the first step. */
    funnel: function (c) {
      var rowH = 34, n = rowNames(c.labels, c.W), padL = n.pad, padR = 92, H = c.labels.length * rowH + 4, svg = '', hits = [], v = c.series[0].values;
      var first = v[0] || 0, max = Math.max.apply(null, v.concat(1)), iw = c.W - padL - padR;
      c.labels.forEach(function (l, i) {
        var y = i * rowH + 6, bw = (v[i] || 0) / max * iw;
        svg += text(padL - 8, y + 15, n.short[i], 'end', 'direct-label', 'font-weight:500');
        svg += '<rect class="track" x="' + padL + '" y="' + y + '" width="' + iw + '" height="20" rx="4"/>';
        svg += '<path class="bar" d="' + barPath(padL, y, bw, 20, 4, true) + '" fill="' + barFill(c.uid, 0) + '"/>';
        svg += text(padL + iw + 8, y + 15, c.fmt(v[i]) + (first && i ? ' · ' + Math.round(v[i] / first * 100) + '%' : ''), null, 'direct-label');
        hits.push({ x: padL, y: y - 6, w: iw, h: rowH, i: i, s: [0], note: first && i ? Math.round(v[i] / first * 100) + '% of the first step' + (v[i - 1] ? ', ' + Math.round(v[i] / v[i - 1] * 100) + '% of the step before' : '') : '' });
      });
      return { svg: svg, H: H, hits: hits };
    },
    /* Low, middle and high for each row: series are exactly [low, middle, high]. */
    range: function (c) {
      var rowH = 38, n = rowNames(c.labels, c.W), padL = n.pad, padR = 64, H = c.labels.length * rowH + 24, svg = '', hits = [], t;
      var lo = c.series[0].values, mid = c.series[1].values, hi = c.series[2].values;
      var max = niceMax(Math.max.apply(null, hi.map(function (v) { return v || 0; }).concat(0))), x = function (v) { return padL + v / max * (c.W - padL - padR); };
      svg += '<g class="grid">'; for (t = 0; t <= 4; t++) svg += '<line x1="' + x(max * t / 4) + '" x2="' + x(max * t / 4) + '" y1="0" y2="' + (H - 24) + '"/>'; svg += '</g><g class="axis">';
      for (t = 0; t <= 4; t++) svg += text(x(max * t / 4), H - 6, c.axis(max * t / 4), 'middle'); svg += '</g>';
      c.labels.forEach(function (l, i) {
        var y = i * rowH + 18, known = lo[i] != null && mid[i] != null && hi[i] != null;
        svg += text(padL - 8, y + 4, n.short[i], 'end', 'direct-label', 'font-weight:500');
        if (known) {
          svg += '<line class="span" x1="' + x(lo[i]) + '" x2="' + x(hi[i]) + '" y1="' + y + '" y2="' + y + '" stroke="' + hue(0) + '"/>' + marker(x(mid[i]), y, hue(0));
          svg += text(x(hi[i]) + 10, y + 4, c.fmt(mid[i]), null, 'direct-label');
        } else svg += text(padL + 6, y + 4, c.empty, null, 'empty');
        hits.push({ x: padL, y: y - 18, w: known ? Math.max(24, x(hi[i]) - padL + 12) : 80, h: rowH, i: i, s: [0, 1, 2] });
      });
      return { svg: svg, H: H, hits: hits };
    },
    /* Amounts in a grid, one hue from light to dark. Labels are columns and series are rows. */
    heatmap: function (c) {
      var names = c.series.map(function (s) { return s.name; }), n = rowNames(names, c.W), padL = n.pad, rowH = 34, top = 30, H = top + names.length * rowH, svg = '<g class="axis">', hits = [];
      var cw = (c.W - padL) / Math.max(1, c.labels.length), room = Math.max(2, Math.floor((cw - 4) / 6.2));
      var max = Math.max.apply(null, c.series.reduce(function (a, s) { return a.concat(s.values); }, [0]));
      c.labels.forEach(function (l, i) { l = String(l); svg += text(padL + cw * i + cw / 2, 18, l.length > room ? l.slice(0, Math.max(1, room - 1)) + '…' : l, 'middle'); });
      svg += '</g>';
      c.series.forEach(function (s, r) {
        var y = top + r * rowH, known = s.values.some(function (v) { return v != null; });
        svg += text(padL - 8, y + 21, n.short[r], 'end', 'direct-label', 'font-weight:500');
        if (!known) { svg += text(padL + 8, y + 21, c.empty, null, 'empty'); return; }
        c.labels.forEach(function (l, i) {
          var v = s.values[i], step = v > 0 && max ? Math.min(4, Math.ceil(v / max * 5) - 1) : -1;
          svg += '<rect class="cell" x="' + (padL + cw * i + 1) + '" y="' + (y + 1) + '" width="' + Math.max(1, cw - 2) + '" height="' + (rowH - 2) + '" rx="4" style="fill:' + (step < 0 ? 'var(--nds-surface)' : heat(step)) + '"/>';
          if (cw >= 26) svg += text(padL + cw * i + cw / 2, y + 21, c.fmt(v), 'middle', v ? 'value' : 'value value--zero');
          hits.push({ x: padL + cw * i, y: y, w: cw, h: rowH, i: i, s: [r] });
        });
      });
      return { svg: svg, H: H, hits: hits };
    },
    line: function (c) { return upright(c, true); },
    bar: function (c) { return upright(c, false); }
  };
  function heat(step) { return 'color-mix(in srgb, var(--nds-chart-1) ' + HEAT[step] + '%, var(--nds-surface))'; }

  function upright(c, line) {
    var labels = c.labels, series = c.series, W = c.W, H = 240, svg = '', hits = [], g;
    var max = niceMax(Math.max.apply(null, series.reduce(function (a, s) { return a.concat(s.values); }, [0])));
    var named = line && series.length > 1 && series.length <= 4 && W >= 420;
    var longest = Math.max.apply(null, series.map(function (s) { return String(s.name).length; }));
    var pl = 40, pr = line ? (named || series.length === 1 ? Math.min(150, Math.max(84, longest * 7 + 16)) : 16) : 12, pt = 12, pb = 28, ih = H - pt - pb, iw = W - pl - pr;
    if (line && series.length === 1) pr = 48, iw = W - pl - pr;
    var y = function (v) { return pt + ih - v / max * ih; };
    svg += '<g class="grid">'; for (g = 1; g <= 4; g++) svg += '<line x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(max * g / 4) + '" y2="' + y(max * g / 4) + '"/>'; svg += '</g><g class="axis">';
    for (g = 0; g <= 4; g++) svg += text(pl - 8, y(max * g / 4) + 4, c.axis(max * g / 4), 'end');
    var step = iw / Math.max(1, labels.length), wide = Math.max.apply(null, labels.map(function (l) { return String(l).length; }).concat(0)) * 6.4 + 8, every = Math.max(1, Math.ceil(wide / step));
    // Names that would touch are thinned out, counting from the last one so that "now" keeps its name.
    labels.forEach(function (l, i) { if ((labels.length - 1 - i) % every === 0) svg += text(pl + step * i + step / 2, H - 8, l, 'middle'); });
    svg += '</g><line class="baseline" x1="' + pl + '" x2="' + (W - pr) + '" y1="' + y(0) + '" y2="' + y(0) + '"/>';
    if (line) {
      var cx = function (i) { return pl + step * i + step / 2; }, ends = [];
      series.forEach(function (s, si) {
        var d = '', area = '', run = '', first = -1, last = -1;
        // Close every uninterrupted run under its own endpoints. A missing
        // value must break both the stroke and the area, not just the stroke.
        function finishRun() {
          if (!run) return;
          d += run;
          if (last > first) area += run + 'L' + cx(last).toFixed(1) + ' ' + y(0) + 'L' + cx(first).toFixed(1) + ' ' + y(0) + 'Z';
          run = '';
        }
        s.values.forEach(function (v, i) {
          if (v == null) { finishRun(); return; }
          if (!run) first = i;
          run += (run ? 'L' : 'M') + cx(i).toFixed(1) + ' ' + y(v).toFixed(1);
          last = i;
        });
        finishRun();
        if (area && c.cs.area && si < 5) svg += '<path class="series-area" d="' + area + '" fill="url(#' + c.uid + '-a' + si + ')"/>';
        if (d) svg += '<path class="series-line" d="' + d + '" stroke="' + c.solid(si) + '"/>';
        s.values.forEach(function (v, i) { if (v != null) svg += marker(cx(i), y(v), c.solid(si)); });
        var lv = s.values[s.values.length - 1];
        if (lv != null && (named || series.length === 1)) ends.push({ y: y(lv) + 4, name: series.length === 1 ? c.fmt(lv) : s.name });
      });
      // Names at the line ends are moved apart when the lines finish close together.
      ends.sort(function (a, b) { return a.y - b.y; });
      ends.forEach(function (e, i) { if (i && e.y - ends[i - 1].y < 15) e.y = ends[i - 1].y + 15; });
      var over = ends.length ? ends[ends.length - 1].y - (H - pb) : 0;
      if (over > 0) for (g = ends.length - 1; g >= 0; g--) { var cap = g === ends.length - 1 ? H - pb : ends[g + 1].y - 15; if (ends[g].y > cap) ends[g].y = cap; }
      ends.forEach(function (e) { svg += text(cx(labels.length - 1) + 10, e.y, e.name, null, 'direct-label' + (named ? ' line-end-name' : '')); });
      svg += '<line class="crosshair" x1="0" x2="0" y1="' + pt + '" y2="' + (pt + ih) + '" visibility="hidden"/>';
      labels.forEach(function (l, i) { hits.push({ x: pl + step * i, y: pt, w: step, h: ih, i: i, cx: cx(i), s: series.map(function (_, k) { return k; }) }); });
    } else {
      var n = series.length, gw = Math.min(step * 0.72, 28 * n + 2 * (n - 1)), bw = (gw - 2 * (n - 1)) / n;
      labels.forEach(function (l, i) {
        var gx = pl + step * i + (step - gw) / 2;
        series.forEach(function (s, si) {
          var v = s.values[i] || 0, bx = gx + si * (bw + 2);
          svg += '<path class="bar" d="' + barPath(bx, y(v), bw, y(0) - y(v), 4) + '" fill="' + c.paint(si) + '"/>';
          hits.push({ x: n > 1 ? bx : pl + step * i, y: pt, w: n > 1 ? bw : step, h: ih, i: i, s: [si] });
        });
      });
    }
    return { svg: svg, H: H, hits: hits };
  }

  function read(el, name) { return JSON.parse(el.getAttribute('data-' + name) || '[]'); }

  function chart(el, opts) {
    el.__ndsChart = opts = opts || {};
    var type = opts.type || el.getAttribute('data-nds-chart'); if (!TYPES[type]) type = 'bar';
    var labels = opts.labels || read(el, 'labels'), series = opts.series || read(el, 'series');
    var unit = opts.unit != null ? opts.unit : (el.getAttribute('data-unit') || '');
    var percent = opts.percent != null ? opts.percent : el.hasAttribute('data-percent');
    var empty = opts.empty || el.getAttribute('data-empty') || 'No data';
    var fmt = opts.format || function (v) { return num(v) + (v == null ? '' : unit); };
    Array.prototype.slice.call(el.children).forEach(function (n) { if (n.matches('.nds-chart__legend, svg, .nds-chart__tip, .nds-chart__table, .nds-chart__empty')) n.remove(); });
    if (!labels.length || !series.length || (type === 'range' && series.length < 3)) {
      var none = doc.createElement('p'); none.className = 'nds-chart__empty'; none.textContent = empty; el.appendChild(none);
      return watch(el);
    }
    var cs = style(), uid = 'nds-ch' + (++seq);
    var solid = function (i) { return series[i] && series[i].muted ? 'var(--nds-chart-other)' : hue(i); };
    var paint = function (i) { return series[i].muted ? solid(i) : barFill(uid, i); };
    var legend = '';
    if (type === 'heatmap') legend = '<li class="nds-chart__legend-scale"><span>Fewer</span><span class="nds-chart__scale-keys" aria-hidden="true">' + HEAT.map(function (_, i) { return '<span class="nds-chart__key" style="background:' + heat(i) + '"></span>'; }).join('') + '</span><span>More</span></li>';
    else if (type === 'range') legend = '<li><span class="nds-chart__key nds-chart__key--dot" aria-hidden="true" style="background:' + hue(0) + '"></span><span class="nds-chart__legend-label">' + esc(series[1].name) + '</span></li><li><span class="nds-chart__key nds-chart__key--line" aria-hidden="true" style="background:' + hue(0) + '"></span><span class="nds-chart__legend-label">' + esc(series[0].name) + ' to ' + esc(series[2].name).toLowerCase() + '</span></li>';
    else if (series.length > 1 && type !== 'hbar' && type !== 'funnel') legend = series.map(function (s, i) { return '<li><span class="nds-chart__key' + (type === 'line' ? ' nds-chart__key--line' : '') + '" aria-hidden="true" style="background:' + solid(i) + '"></span><span class="nds-chart__legend-label">' + esc(s.name) + '</span></li>'; }).join('');
    if (legend) { var lg = doc.createElement('ul'); lg.className = 'nds-chart__legend'; lg.innerHTML = legend; el.appendChild(lg); }

    var box = global.getComputedStyle(el), side = parseFloat(box.paddingLeft) + parseFloat(box.paddingRight) || 0;
    var W = Math.max(280, Math.round(el.clientWidth - side || 560));
    var out = TYPES[type]({ W: W, labels: labels, series: series, percent: percent, empty: empty, uid: uid, cs: cs, fmt: fmt, axis: opts.format || num, paint: paint, solid: solid });
    var flat = type === 'hbar' || type === 'stack' || type === 'funnel', svg = out.svg, hits = out.hits;
    if (cs.fill === 'gradient' || cs.area) svg = gradDefs(uid, Math.min(5, type === 'hbar' && cs.rowColors ? labels.length : series.length), flat) + svg;
    hits.forEach(function (h, k) { svg += '<rect class="hit" data-hit="' + k + '" x="' + h.x + '" y="' + h.y + '" width="' + h.w + '" height="' + h.h + '"/>'; });
    var cap = el.querySelector('figcaption');
    var wrap = doc.createElement('div');
    wrap.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + out.H + '" width="' + W + '" height="' + out.H + '" role="img" aria-label="' + esc((cap ? cap.textContent.trim() + '. ' : '') + 'Chart; open the data table below for values.') + '">' + svg + '</svg>';
    var svgEl = wrap.firstChild;
    el.appendChild(svgEl);
    fitLineEndNames(svgEl, W);
    var tip = doc.createElement('div'); tip.className = 'nds-chart__tip'; tip.hidden = true;
    el.appendChild(tip);
    var cross = svgEl.querySelector('.crosshair');
    function hide() { tip.hidden = true; if (cross) cross.setAttribute('visibility', 'hidden'); }
    svgEl.addEventListener('pointermove', function (e) {
      var r = e.target.closest('[data-hit]');
      if (!r) return hide();
      var h = hits[+r.getAttribute('data-hit')];
      tip.innerHTML = '<b>' + esc(labels[h.i]) + '</b>' + h.s.map(function (si) {
        var v = series[si].values[h.i], share = percent && h.total ? ' (' + Math.round(v / h.total * 100) + '%)' : '';
        return '<span class="nds-chart__tip-row"><i aria-hidden="true" style="background:' + (type === 'range' || type === 'heatmap' ? hue(0) : solid(si)) + '"></i><span class="nds-chart__tip-text">' + esc(series[si].name) + ': ' + esc(v == null ? empty : fmt(v)) + share + '</span></span>';
      }).join('') + (h.note ? '<div>' + esc(h.note) + '</div>' : '');
      tip.hidden = false;
      // The positioned containing block starts at the inside of the figure's border.
      var b = el.getBoundingClientRect(), x = e.clientX - b.left - el.clientLeft;
      var px = x + 14, right = Math.max(0, el.clientWidth - tip.offsetWidth);
      if (px > right) px = x - tip.offsetWidth - 14;
      tip.style.left = Math.max(0, Math.min(px, right)) + 'px';
      tip.style.top = (e.clientY - b.top - el.clientTop + 14) + 'px';
      if (cross && h.cx != null) { cross.setAttribute('x1', h.cx); cross.setAttribute('x2', h.cx); cross.setAttribute('visibility', 'visible'); }
    });
    svgEl.addEventListener('pointerleave', hide);
    el.appendChild(table(type, labels, series, fmt, empty, cap ? cap.textContent.trim() : ''));
    watch(el);
  }

  /** End names duplicate the legend and table. Fit their visual text to the
   * right margin using the actual rendered font, not a character-width guess.
   * Keep the full series name in the legend, data table and pointer tooltip. */
  function fitLineEndNames(svg, W) {
    var names = Array.prototype.map.call(svg.querySelectorAll('.line-end-name'), function (node) {
      return { node: node, full: node.textContent };
    });
    if (!names.length) return;
    function fit() {
      if (!svg.isConnected) return;
      names.forEach(function (entry) {
        var node = entry.node, full = entry.full, edge = W - 4;
        node.textContent = full;
        function inside() { var b = node.getBBox(); return b.x >= 0 && b.x + b.width <= edge; }
        if (inside()) return;
        var chars = Array.from(full), low = 0, high = chars.length;
        // Binary search for a prefix, including the ellipsis in every measurement.
        while (low < high) {
          var mid = Math.ceil((low + high) / 2);
          node.textContent = chars.slice(0, mid).join('') + '…';
          if (inside()) low = mid; else high = mid - 1;
        }
        node.textContent = chars.slice(0, low).join('') + '…';
        if (!inside()) node.textContent = '';
      });
    }
    fit();
    // Webfont loading can change glyph widths without changing the figure width.
    if (doc.fonts && doc.fonts.status === 'loading') doc.fonts.ready.then(fit);
  }

  /** The same numbers as text. In a heatmap the rows are series, as they are drawn. */
  function table(type, labels, series, fmt, empty, title) {
    var box = doc.createElement('details'); box.className = 'nds-chart__table';
    var cell = function (v) { return '<td>' + esc(v == null ? empty : fmt(v)) + '</td>'; };
    var head = function (names) { return '<thead><tr><td></td>' + names.map(function (n) { return '<th scope="col">' + esc(n) + '</th>'; }).join('') + '</tr></thead>'; };
    var row = function (name, cells) { return '<tr><th scope="row">' + esc(name) + '</th>' + cells.join('') + '</tr>'; };
    var body = type === 'heatmap'
      ? head(labels) + '<tbody>' + series.map(function (s) { return row(s.name, labels.map(function (_, i) { return cell(s.values[i]); })); }).join('')
      : head(series.map(function (s) { return s.name; })) + '<tbody>' + labels.map(function (l, i) { return row(l, series.map(function (s) { return cell(s.values[i]); })); }).join('');
    box.innerHTML = '<summary>Show data table</summary><p class="nds-chart__scroll-hint" hidden>Scroll sideways to see more columns.</p><div class="nds-chart__scroll" role="region" tabindex="0"><table>' + body + '</tbody></table></div>';
    box.querySelector('.nds-chart__scroll').setAttribute('aria-label', title ? title + ': data table' : 'Chart data table');
    box.addEventListener('toggle', function () { updateTableScroll(box); });
    return box;
  }

  function updateTableScroll(box) {
    if (!box || !box.open) return;
    var scroll = box.querySelector('.nds-chart__scroll');
    var overflow = scroll.scrollWidth > scroll.clientWidth + 1;
    scroll.tabIndex = overflow ? 0 : -1;
    box.querySelector('.nds-chart__scroll-hint').hidden = !overflow;
  }

  /** Redraws on a change of width, with whatever data the chart was last given. */
  function watch(el) {
    if (el.__ndsRO || !global.ResizeObserver) return;
    var last = el.clientWidth;
    el.__ndsRO = new global.ResizeObserver(function () {
      var open = el.querySelector('.nds-chart__table[open]');
      if (Math.abs(el.clientWidth - last) <= 24) return updateTableScroll(open);
      last = el.clientWidth;
      var active = doc.activeElement, oldScroll = open && open.querySelector('.nds-chart__scroll');
      var focused = open && open.contains(active) && (active === oldScroll ? '.nds-chart__scroll' : 'summary');
      var offset = oldScroll ? oldScroll.scrollLeft : 0;
      var summaryFocused = !open && active === el.querySelector('.nds-chart__table summary');
      chart(el, el.__ndsChart);
      var next = el.querySelector('.nds-chart__table');
      if (!next) return;
      if (open) {
        next.open = true;
        updateTableScroll(next);
        next.querySelector('.nds-chart__scroll').scrollLeft = offset;
      }
      if (focused || summaryFocused) next.querySelector(focused || 'summary').focus({ preventScroll: true });
    });
    el.__ndsRO.observe(el);
  }

  function sparkMarkup(vals) {
    if (vals.length < 2) return '';
    var W = 200, H = 36, min = Math.min.apply(null, vals), max = Math.max.apply(null, vals), rng = max - min || 1;
    var pts = vals.map(function (v, i) { return [i / (vals.length - 1) * (W - 8) + 4, H - 4 - (v - min) / rng * (H - 8)]; });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="none"><path d="' + pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('') + '" vector-effect="non-scaling-stroke"/><circle cx="' + pts[pts.length - 1][0] + '" cy="' + pts[pts.length - 1][1] + '" r="4"/></svg>';
  }

  return { chart: chart, sparkMarkup: sparkMarkup };
}

  // Theme hooks for chart marks: NDS.theme.chart = { marker: 'diamond', bar: 'blade' }.
  var charts = createCharts(global, function () { return (NDS.theme || {}).chart; });
  var chart = charts.chart;
  function spark(el) { el.innerHTML = charts.sparkMarkup(JSON.parse(el.getAttribute('data-nds-spark') || '[]')); }
  function renderCharts(scope) {
    $all('[data-nds-chart]', scope).forEach(function (el) { if (once(el, 'chart')) chart(el); });
    $all('[data-nds-spark]', scope).forEach(function (el) { if (once(el, 'spark')) spark(el); });
  }

  /* ---------- init ---------- */
  function init(scope) {
    scope = scope || doc;
    renderIcons(scope);
    renderArt(scope);
    wireTabs(scope); wireRadios(scope); wireMenus(scope); wireDialogs(scope); wireSmall(scope); wireCalendars(scope);
    renderCharts(scope);
    syncSwitches(store.get('nds-mode') || mode.get());
    return scope;
  }

  var NDS = global.NDS || {};
  NDS.version = '__VERSION__';
  NDS.init = init;
  NDS.icon = icon;
  NDS.icons = Object.keys(ICONS);
  NDS.illiconNames = Object.keys(ILLICONS);
  NDS.illustrationNames = Object.keys(ILLUSTRATIONS);
  NDS.mode = mode;
  NDS.haptic = haptic;
  NDS.haptics = haptics;
  NDS.toast = toast;
  NDS.chart = chart;
  NDS.illicon = function (name) { var d = ILLICONS[name]; return d ? '<svg viewBox="0 0 64 64" role="img" aria-label="' + esc(d.label) + '">' + paint(d.svg) + '</svg>' : ''; };
  NDS.illustration = function (name) { var d = ILLUSTRATIONS[name]; return d ? '<svg viewBox="0 0 320 240" role="img" aria-label="' + esc(d.label) + '">' + paint(floors(d.svg)) + '</svg>' : ''; };
  NDS.refresh = function (scope) {
    scope = scope || doc;
    repaintIcons(scope);
    $all('[data-nds-chart][data-labels]', scope).forEach(function (el) { if (el.__ndschart) chart(el); });
    $all('[data-nds-logo]', scope).forEach(function (el) { el.__ndslogo = false; });
    $all('[data-nds-illustration]', scope).forEach(function (el) { el.__ndsillustration = false; });
    renderArt(scope);
  };
  NDS.pulse = function (el) { el.classList.remove('nds-animate-pulse'); void el.offsetWidth; el.classList.add('nds-animate-pulse'); };
  NDS.token = function (name, el) { return cssVar('--' + name.replace(/^--/, ''), el); };
  global.NDS = NDS;
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', function () { if (!NDS.manual) init(); });
  else if (!NDS.manual) setTimeout(function () { init(); }, 0);
})(window);
