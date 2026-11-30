"use strict";


const cartes =
    document.querySelectorAll(
        ".carte-item"
    );

let visibles = 6;

function gererDefilement()
{
    if (
        window.innerHeight +
        window.scrollY >=
        document.body.offsetHeight - 100
    )
    {
        for (
            let i = visibles;
            i < visibles + 3 &&
            i < cartes.length;
            i++
        )
        {
            cartes[i].removeAttribute(
                "style"
            );
        }

        visibles += 3;
    }
}

window.addEventListener(
    "scroll",
    gererDefilement
);