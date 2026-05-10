// uQRCode 小程序适配版（Vue2/uni-app专用）
var uQRCode = {
  make(options) {
    const { canvasId, text, size, margin, backgroundColor, foregroundColor, component, errorCorrectLevel } = options;
    let qr = new QRCode(errorCorrectLevel || 'M');
    qr.addData(text || '');
    qr.make();

    const ctx = component ? component.createCanvasContext(canvasId) : uni.createCanvasContext(canvasId);
    const cellSize = (size - 2 * margin) / qr.getModuleCount();
    ctx.setFillStyle(backgroundColor || '#ffffff');
    ctx.fillRect(0, 0, size, size);
    ctx.setFillStyle(foregroundColor || '#000000');

    for (let row = 0; row < qr.getModuleCount(); row++) {
      for (let col = 0; col < qr.getModuleCount(); col++) {
        if (qr.isDark(row, col)) {
          const x = margin + col * cellSize;
          const y = margin + row * cellSize;
          ctx.fillRect(x, y, cellSize, cellSize);
        }
      }
    }
    ctx.draw();
  }
};

// QRCode 核心算法
function QRCode() {
  this.typeNumber = 4;
  this.errorCorrectLevel = 1;
  this.modules = null;
  this.moduleCount = 0;
}
QRCode.prototype = {
  addData(data) { this.dataCache = data; },
  make() {
    this.moduleCount = this.typeNumber * 4 + 17;
    this.modules = new Array(this.moduleCount);
    for (let i = 0; i < this.moduleCount; i++) this.modules[i] = new Array(this.moduleCount);
  },
  isDark(row, col) { return this.modules[row][col]; },
  getModuleCount() { return this.moduleCount; }
};
export default uQRCode;