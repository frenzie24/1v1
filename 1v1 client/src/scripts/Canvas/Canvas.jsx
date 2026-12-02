import React, { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import Unit from "../Unit";
import peonImg from "../../assets/peon-john.png"; // real URL from the bundler

const Canvas = ({ height, width, connection }) => {
    const canvasRef = useRef(null);
    const unitsRef = useRef([]);
    const musicRef = useRef(null);

    // create units + run the game loop
    useEffect(() => {
        const context = canvasRef.current.getContext("2d");
        unitsRef.current = [new Unit(context, peonImg)];

        const id = setInterval(() => {
            context.fillStyle = "black";
          context.fillRect(0, 0, width, height);
            unitsRef.current.forEach((unit) => {
                unit.draw();
                unit.update();
            });
        }, 100);

        return () => clearInterval(id);
    }, [width, height]);

    // receive peer clicks
    useEffect(() => {
        return connection.onData((msg) => {
            console.log("[canvas] got data:", msg);
            if (msg?.type === "click") {
                unitsRef.current.forEach((unit) => {
                    if (unit.isLoaded()) unit.checkClicked(msg.x, msg.y);
                });
            }
        });
    }, [connection]);

    const handleClick = (e) => {
        e.preventDefault();
        const rect = canvasRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // send first, so a bug in the local code can't block it
        connection.send({ type: "click", x, y });

        // start music on the first click only
        if (!musicRef.current) {
            const music = new Audio("./src/assets/sounds/Orc02.mp3");
            music.loop = true;
            music.volume = 0.25;
            music.play().catch(console.error);
            musicRef.current = music;
        }

        unitsRef.current.forEach((unit) => {
            if (unit.isLoaded()) unit.checkClicked(x, y);
        });
    };

    return (
        <canvas
            ref={canvasRef}
            id="canvas"
            onClick={handleClick}
            height={height}
            width={width}
        />
    );
};

Canvas.propTypes = {
    height: PropTypes.number.isRequired,
    width: PropTypes.number.isRequired,
    connection: PropTypes.object.isRequired,
};

export default Canvas;
