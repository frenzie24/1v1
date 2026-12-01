const drawBoundingRect = (context) => {
    context.strokeStyle = "#FF02BF";
    const { dx, dy, dWidth, dHeight } = this.drawRect;
    context.strokeRect(dx, dy, dWidth, dHeight);
};

const Draw = (context, img, drawRect, debugMode) => {
    context.save();

    context.drawImage(img, ...Object.values(drawRect));
    
/*  if (debugMode) {
        drawBoundingRect(context, this.drawRect);
    }
        */
    context.restore();
};


export default Draw;
