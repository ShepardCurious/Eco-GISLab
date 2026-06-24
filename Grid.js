class Grid {
  constructor(cols, rows, cellSize, config) {
    this.cols = cols;
    this.rows = rows;
    this.cellSize = cellSize;

    this.scale = config.scale;
    this.moistureOffset = config.offset;

    this.cells = [];
  }

  init() {
    for (let c = 0; c < this.cols; c++) {
      this.cells[c] = [];

      for (let r = 0; r < this.rows; r++) {
        this.cells[c][r] = new Cell(c, r, this.cellSize);

        let eleNoise = noise(c * this.scale, r * this.scale);
        let moiNoise = noise(c * this.scale + this.moistureOffset, r * this.scale + this.moistureOffset);

        this.cells[c][r].initTerrain(eleNoise, moiNoise);

        
      }
    }
  }

  update() {
    for (let c = 0; c < this.cols; c++) {
      for (let r = 0; r < this.rows; r++) {
        this.cells[c][r].update();
      }
    }
  }

  display() {
    for (let c = 0; c < this.cols; c++) {
      for (let r = 0; r < this.rows; r++) {
        this.cells[c][r].display();
    
      }
    }
  }


}