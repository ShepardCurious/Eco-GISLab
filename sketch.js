
let world;

let worldConfig = {
  scale: 0.05,//地理缩放因子
  offset: 1000,//湿度空间偏移量

  rabbit: {
    type: 'RABBIT',
    initEnergy: 50,
    bodySize: 8,
    jitterIntensity: 0.8,//渲染安全区域
    moveInterval: 1000//速度基因
  }
};


function setup() {
  createCanvas(800, 600);

  world = new Grid(40, 30, 20, worldConfig);
  world.init();
}

function draw() {
  background(20,54,68);
}
