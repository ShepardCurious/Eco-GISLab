class Agent {
  constructor(col, row, cellSize, agentConfig) {
    this.col = col;
    this.row = row;

    this.energy = agentConfig.initEnergy;
    this.bodySize = agentConfig.bodySize;
    this.jitterIntensity = agentConfig.jitterIntensity;
    this.moveInterval = agentConfig.moveInterval;
    this.lastMoveTime = millis() + random(-this.moveInterval, 0);
    

    // 初始化当前格子的像素目标位置
    this.targetX = 0;
    this.targetY = 0;

    this.calculateTargetPosition(cellSize);

    this.x = this.targetX;
    this.y = this.targetY;

    this.type = agentConfig.type;
  }

  update(grid) {
    if (this.type === 'RABBIT') {
      this.rabbitLogic(grid);
    }
    this.energy -= 0.01;

    let currentTime = millis();
    if (currentTime - this.lastMoveTime >= this.moveInterval) {
    
    // 迈开腿移动！
      this.moveRandomly(grid);
    
    // 💡 关键：倒空沙漏！把“上一次移动时间”刷新为此时此刻
      this.lastMoveTime = currentTime; 
  }
    
  }

  moveRandomly(grid) {
    let dCol = random([-1, 0, 1]);
    let dRow = random([-1, 0, 1]);

    let nextCol = this.col + dCol;
    let nextRow = this.row + dRow;

  // 边界防御
    if (nextCol >= 0 && nextCol < grid.cols && nextRow >= 0 && nextRow < grid.rows) {
    // 💡 1. 逻辑瞬间变迁！现在兔子已经百分之百合法占领了新格子！
      this.col = nextCol;
      this.row = nextRow;

    // 💡 2. 重新计算它的【视觉目标】，告诉它的身体：你该往新格子飘过去了
      this.calculateTargetPosition(grid.cellSize);
   }
    
 }

  calculateTargetPosition(cellSize) {
    let centerX = this.col * cellSize + cellSize / 2;
    let centerY = this.row * cellSize + cellSize / 2;
    let maxSafetyRange = (cellSize - this.bodySize) / 2;
    let jitterRange = maxSafetyRange * this.jitterIntensity; 

  // 💡 注意：这里改的是 target，是终点，而不是直接改当前的 x, y！
    this.targetX = centerX + random(-jitterRange, jitterRange);
    this.targetY = centerY + random(-jitterRange, jitterRange);
  }

  rabbitLogic(grid) {
    let currentCell = grid.cells[this.col][this.row];
    if (currentCell.terrainType === 'FOREST' && currentCell.vegetation > 0.2) {
      this.energy += 1;
      currentCell.beEaten(0.0005);
  }
}

  

  display() {
    this.x = lerp(this.x, this.targetX, 0.1);
    this.y = lerp(this.y, this.targetY, 0.1);

  // 真正画出兔子
    fill(255, 100, 100);
    noStroke();
    ellipse(this.x, this.y, this.bodySize);

    
    
  }
}