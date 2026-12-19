EMOTIMART SPRITE ART
====================
Drop PNG files here and the game uses them instead of the built-in drawn sprites.

Folder layout:   sprites/<character>/<mood>.png
Fallback:        sprites/<character>/default.png   (used when a mood has no file)

Characters:  kara  mina  mgr  ota  stroller  courier  kid
  (mgr = the Manager, ota = Mr. Ota, stroller = the neighbour, courier, kid)

Moods the game asks for:
  neutral  calm  flat  stern  soft  warm  worried  hurt
  smile  shy  wow  curious  closed  pout
A missing mood falls back to the matching base look, then to default.png, then to the drawn sprite.

Image size and framing:
  - Transparent PNG, waist-up, facing the player, like a visual novel stand sprite.
  - Recommended 1000 x 1250 px (4:5). The bottom edge of the image sits at the bottom of the screen
    and the dialogue box covers the lower part, so keep faces in the upper half.
  - One image per mood works. Do not include a background.

Two people on screen are placed left and right automatically; the speaker is brightened and the
other one is dimmed. On a phone-shaped window only the speaker is shown.
