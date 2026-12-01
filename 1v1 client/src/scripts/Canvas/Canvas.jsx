// src/components/Canvas.js
import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import Unit from "../Unit";

import peonImg from "../../assets/peon-john.png";

//import '../style.css';
const Canvas = ({ draw, height, width, handleClick }) => {
    const [Width, setWidth] = useState(width);
    const canvas = React.useRef();
    // const context = canvas.current.getContext("2d");
    // create units array
    const [units, setUnits] = useState([]);
    const [firstRun, setFirstRun] = useState(true);
    const gameLoop = (context) => {
        if (!firstRun) {
            setInterval(() => {
                context.fillStyle = "blue";
                context.fillRect(0, 0, width, height);
                units.forEach(unit => {
                    ;
                    unit.update();
                    unit.draw()
                });
                //draw(context);
                /* if (!units) {
                    
                } else {
                    units.forEach((unit) => {
                        ;
                        unit.draw();
                    });
                }*/
            }, 100);
        }
    };

    function handleClick(e) {
        if (firstRun) {
            /*const _music = new Audio("./src/assets/sounds/Orc02.mp3");
      _music.addEventListener("canplaythrough", (ev) => {
        console.count('loading audtio')
        _music.play()
        _music.volume = 0.25;
      });
      _music.addEventListener('ended', function () {
        _music.currentTime = 0;
        _music.play();
      }, false);
      */
            setFirstRun(false);
            const _units = units;

            /*_units.map((peon) => {
                peon.setActive(true);
            });*/
            setMusic(_music);
            setunits(_units);
        }
        e.preventDefault();
        const x = e.clientX;
        const y = e.clientY;
        units.map((unit) => {
            if (unit.isLoaded()) {
                unit.setActive(unit.checkClicked(x, y));
                // music.play();
            } //else peon.setActive(true);
            // if (peon.getActive()) //music.play();
            // else music.pause();
            // peon.setActive(true);
        });
    }

    React.useEffect(() => {
        if (units) {
            const context = canvas.current.getContext("2d");
            // create a unit and add to units array if array is empty

            //unit.draw();
            gameLoop(context);
        }
    }, [firstRun]);

    useEffect(() => {
        const context = canvas.current.getContext("2d");
        //if (!firstRun) {
        const unit = [new Unit(context, peonImg)];
        setUnits(unit);
        //}
        setFirstRun(false);
    }, []);

    //useEffect(() => {}, [Width]);
    return (
        <canvas
            ref={canvas}
            id="canvas"
            onClick={handleClick}
            height={height ? height : "250px"}
            width={Width}
        />
    );
};

Canvas.propTypes = {
    //draw: PropTypes.func.isRequired,
    height: PropTypes.number.isRequired,
    width: PropTypes.number.isRequired,
};
export default Canvas;
