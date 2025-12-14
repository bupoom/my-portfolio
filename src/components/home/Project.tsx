import { useMemo, useState } from "react";

type Object = {
  title: string;
  description: string;
  link?: string;
  picture?: string[];
};

const Projects: Object[] = [
  {
    title: "Kujateaw_ReactNative",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quaerat accusantium odit, ducimus velit amet pariatur, aspernatur commodi eum excepturi mollitia deleniti atque quae, cum maxime eveniet eius dicta dolorem sint?",
    link: "https://github.com/bupoom/KU-ja-teaw",
    picture: ["src/assets/React-icon.png", "src/assets/tailwind.png"],
  },
  {
    title: "Favorite Song Predictor",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quaerat accusantium odit, ducimus velit amet pariatur, aspernatur commodi eum excepturi mollitia deleniti atque quae, cum maxime eveniet eius dicta dolorem sint?",
    link: "https://github.com/bupoom/Fav_song_ML",
    picture: ["src/assets/Pytorch_logo.png"],
  },
];

const Exprience_list: Object[] = [
  {
    title: "Teacher Assitance",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quaerat accusantium odit, ducimus velit amet pariatur, aspernatur commodi eum excepturi mollitia deleniti atque quae, cum maxime eveniet eius dicta dolorem sint?",
  },
  {
    title: "Ku Chorus Sound Engineering",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quaerat accusantium odit, ducimus velit amet pariatur, aspernatur commodi eum excepturi mollitia deleniti atque quae, cum maxime eveniet eius dicta dolorem sint?",
  },
];

export function ObjectSection(props: { slides: Object[] }) {
  const slides: Object[] = props.slides;
  const [index, setIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const size = slides.length;

  const current = useMemo(() => slides[index], [index]);

  const handleTransition = (callback: () => void) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      callback();
      setTimeout(() => setIsAnimating(false), 50);
    }, 300);
  };

  const next = () =>
    handleTransition(() => setIndex((prev) => (prev + 1) % size));
  const prev = () =>
    handleTransition(() => setIndex((prev) => (prev - 1 + size) % size));

  return (
    <div className="relative flex flex-col justify-between w-full h-80 max-w-xl overflow-hidden rounded-2xl bg-white p-6 shadow-xl">
      <div
        style={{
          opacity: isAnimating ? 0 : 1,
          transform: isAnimating ? "translateY(20px)" : "translateY(0)",
          transition: "all 0.3s ease-in-out",
        }}
      >
        <h2 className="text-2xl font-semibold text-gray-900">
          {current.title}
        </h2>

        <p className="mt-2 text-sm text-gray-600">{current.description}</p>

        {current.picture && (
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {current.picture.map((src) => (
              <img
                key={src}
                src={src}
                alt={current.title}
                className="h-12 w-12 rounded object-contain"
              />
            ))}
          </div>
        )}

        {/* ✅ FIXED */}
        {current.link && (
          <a
            href={current.link}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-block rounded-lg bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-800"
          >
            View on GitHub
          </a>
        )}
      </div>

      <div className="mt-6 flex justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          disabled={isAnimating}
          className="rounded-xl bg-gray-200 px-4 py-1 text-sm text-black hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Prev
        </button>

        <button
          type="button"
          onClick={next}
          disabled={isAnimating}
          className="rounded-xl bg-gray-200 px-4 py-1 text-sm text-black hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default function ProjectAndExperience() {
  return (
    <section
      id="projects"
      className="grid grid-cols-1 lg:grid-cols-2 my-20 bg-secondary/30 gap-20"
    >
      <div className="sm:my-10 flex flex-col items-center lg:items-end ">
        <h3 className="text-2xl text-foreground font-bold mb-6">
          Projects
        </h3>
        <ObjectSection slides={Projects} />
      </div>
      <div className="sm:my-10 flex flex-col items-center lg:items-start ">
        <h3 className="text-2xl text-foreground font-bold mb-6">
          Work Experience
        </h3>
        <ObjectSection slides={Exprience_list} />
      </div>
    </section>
  );
}