document.body.style.background = "#f2f2f2";
function gradient(x, y, X, Y, ...colors) {
  const g = c.createLinearGradient(x, y, X, Y);
  colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
  return g;
}
function glow(x, y, r, light, dark) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, light);
  g.addColorStop(1, dark);
  return g;
}
function shadow(blur = 0, y = 0, color = "#0004") {
  c.shadowColor = blur ? color : "transparent";
  c.shadowBlur = blur;
  c.shadowOffsetY = y;
}
function stroke(points, color, width = 1) {
  c.beginPath();
  points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.strokeStyle = color;
  c.lineWidth = width;
  c.lineJoin = c.lineCap = "round";
  c.stroke();
}
function cable(x, y, dx, dy, swing) {
  const path = Array.from({ length: 61 }, (_, i) => {
    const t = i / 60;
    return [
      x + dx * t + swing * sin(t * Math.PI),
      y + dy * t - 30 * sin(t * Math.PI),
    ];
  });
  stroke(path, "#161619", 6);
  stroke(
    path.map(([x, y]) => [x, y - 1]),
    "#555",
    1.5,
  );
}
function metal(y, h) {
  return gradient(0, y, 0, y + h, "#fff", "#b5b5b7", "#f4f4f5", "#88898b");
}
let target = 0,
  position = 0,
  velocity = 0,
  start;
run(
  380,
  380,
  (dt) => {
    const force = (target - position) * 330 - 26 * velocity;
    velocity += force * dt;
    position += velocity * dt;
    const s = position * 2 - 1,
      ridge = 190 + 58 * s;
    shadow(15, 7, "#0003");
    box(55, 135, 270, 110, 55, "#fff");
    shadow();
    box(
      55,
      134,
      270,
      110,
      55,
      gradient(0, 134, 0, 244, "#ababaf", "#d5d5d6", "#fff"),
    );
    box(
      59,
      138,
      262,
      102,
      51,
      gradient(0, 138, 0, 240, "#878789", "#bdbdc0", "#dededf"),
    );
    shadow(20, 14, "#0005");
    box(68, 143, 244, 96, 48, gradient(0, 143, 0, 239, "#ddd", "#ccc", "#999"));
    shadow();
    c.save();
    c.translate(190, 186);
    c.scale(s < 0 ? 1 : -1, 1);
    const lift = abs(s);
    c.beginPath();
    c.moveTo(-72, -47 - 10 * lift);
    c.bezierCurveTo(-140, -48 - 12 * lift, -140, 49, -74, 48);
    c.lineTo(73, 48);
    c.bezierCurveTo(137, 48, 137, -43, 73, -43);
    c.bezierCurveTo(14, -43, -29, -47 - 10 * lift, -72, -47 - 10 * lift);
    c.fillStyle = gradient(
      0,
      -56,
      0,
      48,
      "white",
      "#f6f6f6",
      "#d1d1d4",
      "#aaa",
    );
    c.fill();
    c.clip();
    c.globalAlpha = lift;
    c.beginPath();
    c.ellipse(43, 0, 91, 49, 0.11, 0, TAU);
    c.fillStyle = gradient(43, -48, 43, 49, "#c4c4c7", "#dfdfe1", "#f9f9fa");
    c.fill();
    c.strokeStyle = "#ffffffbf";
    c.lineWidth = 2;
    c.stroke();
    c.restore();
    dot(270, 189, 4, "white");
    dot(270, 188, 3.5, target ? "#7056ff" : "#999");
  },
  (type, x, y) => {
    if (type === "start")
      start = abs(y - 190) < 72 && abs(x - 190) < 145 ? x : null;
    if (start == null) return;
    if (type === "move") target = x > 190 ? 1 : 0;
    if (type === "end") {
      if (abs(x - start) < 6) target = 1 - target;
      start = null;
    }
  },
);
