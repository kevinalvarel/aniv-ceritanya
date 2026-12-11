"use client";

import { useState } from "react";
import CodeSlots, { type CodeSlotsStatus } from "@/components/CodeSlots";
import Numpad from "@/components/Numpad";
import WrongCodeDialog from "@/components/WrongCodeDialog";
import { useRouter } from "next/navigation";

const LENGTH = 6;
const CORRECT_CODE = "260126";

export default function CodeEntry() {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState<CodeSlotsStatus>("idle");
  const [wrongOpen, setWrongOpen] = useState(false);

  const router = useRouter();

  const check = (c: string) => {
    if (c === CORRECT_CODE) {
      setStatus("success");
      setTimeout(() => {
        router.push("/main");
      }, 1000);
    } else {
      // "error" turns the slots red and drains them while the dialog opens.
      setStatus("error");
      setWrongOpen(true);
    }
  };

  const retry = () => {
    setWrongOpen(false);
    setStatus("idle");
  };

  const locked = status !== "idle";

  return (
    <div className="flex flex-col items-center gap-8 rounded-3xl bg-pink-100 p-8">
      <CodeSlots
        length={LENGTH}
        value={code}
        onChange={setCode}
        onComplete={check}
        status={status}
        autoFocus
        accentColor="#ec4899"
        inkColor="#be185d"
        slotColor="#fbcfe8"
        digitColor="#ffffff"
        dangerColor="#e11d48"
        radius={16}
        bounce={0.4}
      />
      <Numpad
        disabled={status === "success"}
        onDigit={(d) => !locked && code.length < LENGTH && setCode(code + d)}
        onDelete={() => !locked && setCode(code.slice(0, -1))}
      />
      <WrongCodeDialog open={wrongOpen} onClose={retry} />
    </div>
  );
}
