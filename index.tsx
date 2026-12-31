import { createFileRoute } from "@tanstack/react-router";
import pessoa from "@/assets/pessoa.png.asset.json";
import { useState } from "react";
import { LocationConsent } from "@/components/location-consent";

const title = "Descubra o que ele fez bêbado";
const description = "Um quadro com a foto dele e um botão para descobrir o que ele fez bêbado.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [opened, setOpened] = useState(false);
  return (
    <main className="wall flex min-h-screen flex-col items-center justify-center gap-10 px-6 py-12 font-sans">
      <h1 className="sr-only">{title}</h1>
      <div className="gilded-frame w-full max-w-sm rounded-sm p-5 sm:p-6">
        <div className="bg-mat p-3 shadow-[inset_0_2px_10px_oklch(0_0_0/0.45)] sm:p-4">
          <img
            src={pessoa.url}
            alt="Foto da pessoa no quadro"
            fetchPriority="high"
            className="aspect-[5/6] w-full object-cover shadow-[0_0_0_1px_oklch(0_0_0/0.3)]"
          />
        </div>
      </div>
      <button
        type="button"
        onClick={() => setOpened(true)}
        aria-expanded={opened}
        aria-controls="optional-location"
        className="gilded-button font-display rounded-full px-8 py-4 text-lg text-primary-foreground transition-transform hover:-translate-y-0.5 active:translate-y-0 focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden sm:text-xl"
      >
        Descubra o que ele fez bebado
      </button>
      {opened && <LocationConsent />}
    </main>
  );
}
