class Cell {
  constructor(col, row, size) {
    this.col = col;
    this.row = row;
    this.size = size;
    this.x = col * size;
    this.y = row * size;
    
    this.elevation = 0;
    this.moisture = 0;
    
    this.terrainType = 'NONE'; // 地形属性标签
    this.vegetation = 0;       // 植被量（动态生态值）
    
  }
  
  initTerrain(ele, moi) {
    this.elevation = ele;
    this.moisture = moi + (1.0 - this.elevation) * 0.3;
    //Todo: 初始植被潜力值与地貌标签的设定如何实践
    this.moisture = constrain(this.moisture, 0, 1);

    let basePotential = this.moisture * (1.0 - this.elevation);

    if (this.elevation < 0.35) {
      this.terrainType = 'OCEAN';
      this.vegetation = 0;
    } else if (this.elevation < 0.42) {
      this.terrainType = 'BEACH';
      this.vegetation = basePotential * 0.1;
    } else if (this.elevation < 0.80) { //陆地区域
        if (this.moisture > 0.45) {
          this.terrainType = 'FOREST';
          this.vegetation = constrain(basePotential * 1.5, 0, 1);
        } else {
          this.terrainType = 'DESERT';
          this.vegetation = constrain(basePotential * 0.05, 0, 1);
        }
    } else {
      this.terrainType = 'SNOW';
      this.vegetation = 0;
    }
    this.vegetation = constrain(this.vegetation, 0, 1);
}
  update() {
    if (this.terrainType === 'FOREST') {
      this.vegetation = this.vegetation + 0.001;
    } else if (this.terrainType === 'DESERT') {
      this.vegetation += 0.0001;
    }
    this.vegetation = constrain(this.vegetation, 0, 1);
    
    
  }
  display() {

  
}

  beEaten(amount){
    if (this.terrainType === 'FOREST' || this.terrainType === 'DESERT') {
      this.vegetation -= amount;

      this.vegetation = constrain(this.vegetation, 0, 1);
    }
  }
  
}