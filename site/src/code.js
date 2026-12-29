// How to use an icon on each platform. __name__ is the icon's file name, __id__ its variable name, __snake__ its Android name;
// the studio swaps them for the chosen icon.
const web = "Moves and sounds";
const picture = "Picture and sound";
const files = "Download the picture and the sound of this icon in the studio, then add them to your app.";
export const targets = [
  { id: "html", label: "HTML", gets: web, add: "npx kerincing add __name__", lang: "html", code: `<button id="my-button"></button>

<script type="module">
  import __id__ from "./kerincing/icons/__name__.js";
  import { mount } from "./kerincing/mount.js";

  mount(document.querySelector("#my-button"), __id__, { size: 48 });
</script>` },
  { id: "react", label: "React", gets: web, add: "npx kerincing add __name__ --for react", lang: "jsx", code: `import __id__ from "./kerincing/icons/__name__.js";
import { Kerincing } from "./kerincing/Kerincing.jsx";

export function MyButton() {
  return <Kerincing icon={__id__} look="fun" size={48} />;
}` },
  { id: "vue", label: "Vue", gets: web, add: "npx kerincing add __name__ --for vue", lang: "vue", code: `<script setup>
import __id__ from "./kerincing/icons/__name__.js";
import Kerincing from "./kerincing/Kerincing.vue";
</script>

<template>
  <Kerincing :icon="__id__" look="fun" :size="48" />
</template>` },
  { id: "svelte", label: "Svelte", gets: web, add: "npx kerincing add __name__ --for svelte", lang: "svelte", code: `<script>
  import __id__ from "./kerincing/icons/__name__.js";
  import Kerincing from "./kerincing/Kerincing.svelte";
</script>

<Kerincing icon={__id__} look="fun" size={48} />` },
  { id: "flutter", label: "Flutter", gets: picture, files, add: "flutter pub add flutter_svg audioplayers", lang: "dart", code: `import 'package:audioplayers/audioplayers.dart';
import 'package:flutter/material.dart';
import 'package:flutter_svg/flutter_svg.dart';

// List both files under "assets:" in pubspec.yaml.
final player = AudioPlayer();

Widget myButton() => IconButton(
      onPressed: () => player.play(AssetSource('__name__.wav')),
      icon: SvgPicture.asset('assets/__name__.svg', width: 48),
    );` },
  { id: "swiftui", label: "SwiftUI", gets: picture, files, lang: "swift", code: `import AVFoundation
import SwiftUI

// __name__.svg goes in Assets.xcassets, __name__.wav in the app target.
struct MyButton: View {
  @State private var player = Bundle.main
    .url(forResource: "__name__", withExtension: "wav")
    .flatMap { try? AVAudioPlayer(contentsOf: $0) }

  var body: some View {
    Button { player?.play() } label: {
      Image("__name__").resizable().frame(width: 48, height: 48)
    }
  }
}` },
  { id: "compose", label: "Compose", gets: picture, files, lang: "kotlin", code: `import android.media.MediaPlayer
import androidx.compose.foundation.layout.size
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.dp

// Import the picture with New > Vector Asset as __snake__,
// and save the sound as res/raw/__snake__.wav.
@Composable
fun MyButton() {
  val context = LocalContext.current
  IconButton(onClick = {
    MediaPlayer.create(context, R.raw.__snake__).apply {
      setOnCompletionListener { release() }
      start()
    }
  }) {
    Icon(painterResource(R.drawable.__snake__), "Play", Modifier.size(48.dp), tint = Color.Unspecified)
  }
}` },
  { id: "agent", label: "Coding agent", gets: web, add: "claude mcp add kerincing -- npx -y kerincing mcp", lang: "md", code: `Add the __name__ icon from Kerincing to the header.
It should move and ring when it is pressed.` },
];
