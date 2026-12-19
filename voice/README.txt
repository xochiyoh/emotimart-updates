KARA VOICE LINES
1. In the game, turn on Developer mode (Options), open Developer tools, press "Build script".
   You get every Kara line with an id and a mood.
2. Record each line and save it as voice/kara/<id>.ogg
3. List the ids you have in voice/kara/index.js, like this:
      window.KARA_VOICE=["1a2b3c4d","5e6f7a8b"];
   Lines without a file stay silent. The player's name in a line is written as {name}; record a neutral version.
