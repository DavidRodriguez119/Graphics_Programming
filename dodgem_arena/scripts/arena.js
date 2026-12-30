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
        push();
        rectMode(CENTER);
        fill(255);
        for (let i = 0; i < this.barriers.length; i++) {
            drawVertices(this.barriers[i].vertices);            
        };
        for (let i = 0; i < this.columns.length; i++) {
            drawVertices(this.columns[i].vertices);            
        };
        pop();
    };
};
/////////////////////////////////////////////////////////