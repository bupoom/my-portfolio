import { useEffect, useState } from "react";

type Star = {
  id: number;
  size: number;
  x: number;
  y: number;
  opacity: number;
  animationDuration: number;
};

export default function StarBackground() {
  const [stars, setStars] = useState<Star[]>();

  useEffect(() => {
    generateStars();
  }, []);

  const generateStars = () => {
    const numberOfStars: number = Math.floor(
      (window.innerWidth * window.innerHeight) / 10000
    );

    const newStars: Star[] = [];
    for (let i: number = 0; i < numberOfStars; i++) {
      newStars.push({
        id: i,
        size: Math.random()* 3,
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: Math.random() * 0.5 + 0.5,
        animationDuration: Math.random() * 4 + 2,
      });
    }
    setStars(newStars);
  };
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 transition-colors duration-300">
      {stars ? (
        stars.map((star) => {
          return (
            <div
              key={star.id}
              className="star animate-pulse-subtle"
              style={{
								width: `${star.size}px`,
								height: `${star.size}px`,
								left: `${star.x}%`,
								top: `${star.y}%`,
								opacity: star.opacity,
								animationDuration: `${star.animationDuration}s`,
							}}
            />
          );
        })
      ) : (
        <div>Loading...</div>
      )}
    </div>
  );
}
