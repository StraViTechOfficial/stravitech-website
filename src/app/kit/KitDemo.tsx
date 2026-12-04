"use client";

import { useState } from "react";
import { Chapters } from "@/components/kit/Chapters";
import { Stage } from "@/components/kit/Stage";
import { useScene } from "@/lib/scene";
import { Approvals, approvalsLabel, approvalsSteps } from "@/scenes/Approvals";
import { Tickets, ticketsLabel, ticketsSteps } from "@/scenes/Tickets";

const chapters = [
  { name: "Approvals", steps: approvalsSteps, label: approvalsLabel, View: Approvals },
  { name: "Service tickets", steps: ticketsSteps, label: ticketsLabel, View: Tickets },
];

export function KitDemo() {
  const [a, setA] = useState(0);
  const ch = chapters[a];
  const scene = useScene(ch.steps, { onDone: () => setA((a + 1) % chapters.length) });
  const View = ch.View;
  return (
    <>
      <Chapters names={chapters.map((c) => c.name)} active={a} onPick={setA} scene={scene} label="Reference screens" />
      <Stage w={1044} h={540} min={0.62} focus={0.3} sceneRef={scene.ref} label={ch.label}>
        <View scene={scene} />
      </Stage>
    </>
  );
}
