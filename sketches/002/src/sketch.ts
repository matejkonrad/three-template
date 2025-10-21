import p5 from "p5";
interface Circle {
  render: () => void;
  move: () => void;
}

const clamp = (value: number, min: number, max: number) => {
  if (value < min) {
    return min;
  }

  if (value > max) {
    return max;
  }

  return value;
};

const circleLine =
  (p: p5) =>
  (
    initialX: number,
    initialY: number,
    height: number,
    initialAcceleration: number,
  ): Circle => {
    let x = initialX;
    let y = initialY;
    let speed = 0;
    let acceleration = initialAcceleration;
    let randy = p.random(0, 1000000000);

    const render = () => {
      p.translate(x, y + height / 2);
      const lighty = p.sin((p.frameCount + randy) * 0.01);
      const l = p.map(lighty, -1, 1, 20, 80);
      for (let i = 0; i < 20; i++) {
        p.fill(0, 0, l, i * 0.005);
        const ij = (acceleration > 0 ? -i : i) * 5;
        p.circle(ij, 0, height - i);
      }

      p.circle(0, 0, height);
      p.resetMatrix();
    };

    const move = () => {
      speed += acceleration;
      speed = clamp(speed, -5, 5);
      if (x > p.width) {
        acceleration = -Math.abs(initialAcceleration);
      } else if (x < 0) {
        acceleration = Math.abs(initialAcceleration);
      }
      x += speed;
      // y += p.map(p.noise(p.frameCount * 0.01), 0, 1, -1, 1);
    };

    return { render, move };
  };

export const sketch = (p: p5) => {
  let circles: Circle[] = [];
  const circleAmount = 20;

  const background = () => {
    p.noStroke();
    p.fill(0);
    p.rect(0, 0, p.width, p.height);
  };

  p.setup = () => {
    p.createCanvas(1200, 1200);
    p.colorMode(p.HSL);

    background();

    // const circleHeght = p.height / circleAmount;
    for (let i = 0; i < circleAmount; i++) {
      const height = p.height / circleAmount;
      const randy = Math.floor(p.random(1, 5));
      console.log({ randy });
      if (randy === 2) {
        continue;
      }
      circles.push(
        circleLine(p)(
          p.random(0, p.height),
          height * i,
          height,
          p.random(-5, 5),
        ),
      );
    }
  };

  p.draw = () => {
    // circleLine(0, p.height / 4);
    circles.forEach((c) => {
      c.move();
      c.render();
    });
  };
};
