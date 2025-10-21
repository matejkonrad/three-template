import p5 from "p5";
import vertShader from "./shaders/lines.vert?raw";
import fragShader from "./shaders/lines.frag?raw";

export const sketch = (p: p5) => {
  let lineShader: p5.Shader;

  p.setup = () => {
    p.createCanvas(1200, 1200, p.WEBGL);
    p.pixelDensity(2);

    // Now use createShader with the actual code strings
    lineShader = p.createShader(vertShader, fragShader);
    p.fill(0);
    p.rectMode(p.CENTER);
    p.rect(0, 0, p.width, p.height);
  };

  p.draw = () => {
    lineShader.setUniform("u_time", p.millis() / 1000);
    p.shader(lineShader);
    p.noStroke();
    p.rect(0, 0, (p.width / 4) * 3, (p.width / 4) * 3);
  };
};
