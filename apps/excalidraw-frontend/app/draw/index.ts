export default function initDraw(canvas: HTMLCanvasElement) {

    const ctx = canvas.getContext("2d");

    if ( !ctx) {
        return;
    }

    // make the canvas black color
    ctx.fillStyle = "rgb(19, 15, 15)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let clicked = false;
    let startX = 0;
    let startY = 0;

    let endX = 0;
    let endY = 0;

    canvas.addEventListener("mousedown", (e) => {
        clicked = true;
        console.log("down x - " + e.clientX);
        console.log("down y - " + e.clientY);

        startX = e.clientX
        startY = e.clientY
    });
    
    canvas.addEventListener("mouseup", (e) => {
        clicked = true;
        console.log("up x - " + e.clientX);
        console.log("up y - " + e.clientY);
        endX = e.clientX
        endY = e.clientY
    });

    canvas.addEventListener("mousemove", (e) => {
        if ( clicked ) {
            const width = e.clientX - startX;
            const height = e.clientY - startY;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "rgb(19, 15, 15)";

            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            ctx.strokeStyle = "rgb(255, 255, 255)";

            ctx.strokeRect(startX, startY, width, height);
        }
    })
             
}