let url = "https://catfact.ninja/fact"
let data;

async function setup() {
    createCanvas(800, 600);

    data = await loadJSON(url);
    print(data);

    cat = {
        image: await loadImage("./assets/ehecat.png"),
        x: 100,
        y: 150,
        width: 250,
        height: 200,
        xSpeed: 1,
        ySpeed: 1
    }
}

function draw() {
    background(127, 255, 212);

    image(cat.image, cat.x, cat.y, cat.width, cat.height);
    
    cat.x += cat.xSpeed;
    cat.y += cat.ySpeed;

    if (cat.x >= width - cat.width || cat.x <= 0) {
        cat.xSpeed = -cat.xSpeed;

    }
    if (cat.y >= height - cat.height || cat.y <= 0) {
        cat.ySpeed = -cat.ySpeed;
        
    }

    rectMode(CENTER);
    textAlign(CENTER, CENTER);
    textSize(25);
    fill('pink');
    text(data.fact, width/2, height/2, width);

    
}

async function mousePressed() {
    data = await loadJSON(url);
}