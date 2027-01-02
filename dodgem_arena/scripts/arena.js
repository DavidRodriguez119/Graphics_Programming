////////////////////Arena Class///////////////////////////
class Arena {

    constructor(world, startingX, startingY, width = 1400, height = 700, barrierThickness = 45){
        this.world = world;
        this.startingX = startingX;
        this.startingY = startingY;
        this.width = width;
        this.height = height;
        this.barrierThickness = barrierThickness;
        this.barriers = [];
        this.columns = [];

        this.createBoundaries();

        //define the start zone as the 20% of the playable area
        this.startZoneWidth = (this.width - 2 * this.barrierThickness) * 0.20
        this.startZone = {
            x: this.startingX + this.barrierThickness,
            y: this.startingY + this.barrierThickness,
            w: this.startZoneWidth,
            h: this.height - 2 * this.barrierThickness
        }

        this.playableArea = {
            x: this.startingX + this.barrierThickness,
            y: this.startingY + this.barrierThickness,
            w: this.width - 2 * this.barrierThickness,
            h: this.height - 2 * this.barrierThickness
        };
    };

    draw(){
        this.drawFloor();
        this.drawStartZone();
        this.drawBoundaries();
    };

    drawFloor(){
        push();
        //boundaries of the playable area

        //color of the arena
        fill(14, 18, 30);
        noStroke();
        rect(this.playableArea.x, this.playableArea.y, this.playableArea.w, this.playableArea.h);

        //arena pattern
        const right = this.playableArea.w + this.playableArea.x;
        const bottom = this.playableArea.h + this.playableArea.y;
        stroke(0, 220, 255, 22);
        strokeWeight(1);
        for (let x = this.playableArea.x; x < right; x += 50) {
            line(x, this.playableArea.y, x, bottom);
        }
        for (let y = this.playableArea.y; y < bottom; y += 50) {
            line(this.playableArea.x, y, right, y);
        }
        pop();
    };

    drawStartZone(){
        //draw the start zone
        push();
        noStroke();
        fill(0, 200, 255, 25);
        rectMode(CORNER);
        rect(this.startZone.x, this.startZone.y, this.startZone.w, this.startZone.h);
        pop();

        //start zone end Line
        push()
        const coordX = this.startZone.x + this.startZone.w;
        const endY = this.startZone.y + this.startZone.h;

        strokeWeight(12)
        stroke(0, 235, 255,30)
        line(coordX, this.startZone.y, coordX, endY);
        strokeWeight(5)
        stroke(0, 235, 255,100)
        line(coordX, this.startZone.y, coordX, endY);
        strokeWeight(2)
        stroke(200, 255, 255, 240)
        line(coordX, this.startZone.y, coordX, endY);
        pop();

        //draw the start zone label
        push();
        translate(this.startZone.w/2 + this.startZone.x, this.startZone.h/2 + this.startZone.y);
        rotate(HALF_PI);
        noStroke();
        textSize(32);
        textStyle(BOLD);
        fill(0, 220, 255, 85)
        textAlign(CENTER, CENTER);
        text("START ZONE", 0, 0);
        pop();
    };

    createBoundaries(){
        //simplified variables
        const x = this.startingX;
        const y = this.startingY;
        const w = this.width;
        const h = this.height;
        const bT = this.barrierThickness;
        
        //4 barriers
        this.barriers.push(
            Matter.Bodies.rectangle(x + w/2, 
                                    y + bT/2, 
                                    w - 2 * bT, 
                                    bT, 
                                    {isStatic : true, label : 'barrier'}),
            Matter.Bodies.rectangle(x + w/2,
                                    y + h - bT/2,
                                    w - 2 * bT, 
                                    bT,
                                    {isStatic : true, label : 'barrier'}),
            Matter.Bodies.rectangle(x + bT/2,
                                    y + h/2,
                                    bT,
                                    h - 2 * bT,
                                    {isStatic : true, label : 'barrier'}),
            Matter.Bodies.rectangle(x + w - bT/2,
                                    y + h/2,
                                    bT,
                                    h - 2 * bT,
                                    {isStatic : true, label : 'barrier'})
        );

        //corner columns
        this.columns.push(
            Matter.Bodies.rectangle(x + bT/2,
                                    y + bT/2, 
                                    bT, 
                                    bT, 
                                    {isStatic : true, label : 'barrier'}),
            Matter.Bodies.rectangle(x + bT/2, 
                                    y + h - bT/2, 
                                    bT, 
                                    bT, 
                                    {isStatic : true, label : 'barrier'}),
            Matter.Bodies.rectangle(x + w - bT/2, 
                                    y + bT/2, 
                                    bT, 
                                    bT, 
                                    {isStatic : true, label : 'barrier'}),
            Matter.Bodies.rectangle(x + w - bT/2, 
                                    y + h - bT/2, 
                                    bT, 
                                    bT, 
                                    {isStatic : true, label : 'barrier'})
        )

        //add the bodies to the World
        Matter.World.add(this.world, [...this.barriers, ...this.columns])
    };

    drawBoundaries(){
        //draw the barries and columns that limit the play area
        push();
        fill(28, 34, 52);
        stroke(15, 20, 32);
        strokeWeight(2);
        for (let i = 0; i < this.barriers.length; i++) {
            drawVertices(this.barriers[i].vertices);            
        };
        pop();

        //Inner bumper rail
        push();
        noFill();
        strokeWeight(14);
        stroke(0, 235, 255, 28);
        rect(this.playableArea.x, this.playableArea.y, this.playableArea.w, this.playableArea.h);

        strokeWeight(6);
        stroke(0, 235, 255, 95);
        rect(this.playableArea.x, this.playableArea.y, this.playableArea.w, this.playableArea.h);

        strokeWeight(2);
        stroke(210, 255, 255, 240);
        rect(this.playableArea.x, this.playableArea.y, this.playableArea.w, this.playableArea.h);
        pop();

        //Columns
        push();
        for (let i = 0; i < this.columns.length; i++) {
            fill(38, 45, 68);
            stroke(15, 20, 32);
            strokeWeight(2);
            drawVertices(this.columns[i].vertices);
            
            fill (18, 25, 42);
            rectMode(CENTER);
            rect(this.columns[i].position.x, this.columns[i].position.y, this.barrierThickness * 0.55, this.barrierThickness * 0.55);

            noStroke();
            fill(0, 235, 255, 28);
            ellipse(this.columns[i].position.x, this.columns[i].position.y, this.barrierThickness * sin(frameCount * 0.05) * 1.3);

            fill(0, 235, 255, 95);
            ellipse(this.columns[i].position.x, this.columns[i].position.y, this.barrierThickness * 0.45);

            fill(0, 235, 255, 240);
            ellipse(this.columns[i].position.x, this.columns[i].position.y, this.barrierThickness * 0.35);

            fill(255, 255, 240, 255);
            ellipse(this.columns[i].position.x, this.columns[i].position.y, this.barrierThickness * 0.15);
        };
        pop();
    };

    //identify if the mouse is inside the start zone
    isInsideStartZone(xValue, yValue, margin){
        if (xValue > this.startZone.x + margin && 
            xValue < this.startZone.x + this.startZone.w - margin && 
            yValue > this.startZone.y + margin &&
            yValue < this.startZone.y + this.startZone.h - margin) {
            return true
        } else {
            return false
        }
    };
};
/////////////////////////////////////////////////////////