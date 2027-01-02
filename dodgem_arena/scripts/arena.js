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

        //define the start zone as the 15% of the playable area
        this.startZoneWidth = (this.width - 2 * this.barrierThickness) * 0.20
        this.startZone = {x: this.startingX + this.barrierThickness,
                          y: this.startingY + this.barrierThickness,
                          w: this.startZoneWidth,
                          h: this.height - 2 * barrierThickness
        }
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
        fill(255);
        for (let i = 0; i < this.barriers.length; i++) {
            drawVertices(this.barriers[i].vertices);            
        };
        for (let i = 0; i < this.columns.length; i++) {
            drawVertices(this.columns[i].vertices);            
        };
        pop();

        //draw the start zone
        push();
        fill(125, 76, 80);
        rectMode(CORNER);
        rect(this.startZone.x, this.startZone.y, this.startZone.w, this.startZone.h);
        pop();

        //draw the start zone label
        push();
        translate(this.startZone.w/2 + this.startZone.x, this.startZone.h/2 + this.startZone.y)
        rotate(HALF_PI)
        textAlign(CENTER, CENTER);
        text("START ZONE", 0, 0);
        pop();
    };

    //identify if the mouse is inside the start zone
    isInsideStartZone(){
        
    };
};
/////////////////////////////////////////////////////////