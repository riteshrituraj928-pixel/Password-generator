let main = document.querySelector("#main");
let copyBtn = document.querySelector("#copyBtn");
let passlengthDisplay = document.querySelector("#Paaswordlength");
let slider = document.querySelector("#slider");
let uppercasecheck = document.querySelector("#Uppercasecheck");
let lowercasecheck = document.querySelector("#Lowercasecheck");
let numberscheck = document.querySelector("#Numberscheck");
let symbolscheck = document.querySelector("#Symbolscheck");
let strength = document.querySelector("#Strength");
let generatebtn = document.querySelector("#generatebtn");

let paaslength = "10";

const lencal = function () {
    passlengthDisplay.innerHTML = paaslength;
    slider.value = paaslength;
};

slider.addEventListener("change", function (event) {
    paaslength = event.target.value;
    lencal();
});

const allCheckBoxes = document.querySelectorAll('input[type="checkbox"]');

let checkCount = function () {
    let cnt = 0;

    allCheckBoxes.forEach(function (checkbox) {
        if (checkbox.checked) {
            cnt++;
        }
    });

    return cnt;
}

allCheckBoxes.forEach((checkbox) => {
    checkbox.addEventListener("change", checkCount);
});

const getrndmInteger = function (min, max) {
    return Math.floor((max - min + 1) * (Math.random()) + min);
}

const getupperAlphabet = function () {
    let n = getrndmInteger(65, 90);
    let ch = String.fromCharCode(n);
    return ch;
}
console.log(getupperAlphabet());
const getLowerAlphabet = function () {
    let n = getrndmInteger(97, 122);
    let ch = String.fromCharCode(n);
    return ch;
}
const symbols = "!@#$%^&*()_+-=[]{}|;:',.<>?/";

const getrndSymbols = function () {
    let n = getrndmInteger(0, symbols.length);
    let ch = symbols.charAt(n);
    return ch;
}
console.log(getrndSymbols());
const getrndNumbers = function () {
    let n = getrndmInteger(0, 9);
    return n;
};
console.log(getrndNumbers());
calcS = function () {
    let pnt = 0;
    if (checkCount() >= 3) {
        pnt++;
    }
    if (symbolscheck.checked) {
        pnt++;
    }
    if (paaslength > 10) {
        pnt++;
    }
    if (checkCount() == 4 && paaslength > 7) {
        pnt = 3;
    }
    return pnt;
}
calcStrength = function () {
    if (calcS() == 3) {
        strength.style.cssText = "background-color: green;";
    }
    else {
        strength.style.cssText = "background-color: red;";
    }
}

generatebtn.addEventListener("click", function (event) {
    let checked = checkCount();
    if (checked == 0) {
        return;
    }
    let str = '';
    if (paaslength < checked) {
        paaslength = checked;
        lencal();
    }
    let allfunc = [];
    let cnt = 0;
    if (uppercasecheck.checked) {
        allfunc.push(getupperAlphabet);
        str += getupperAlphabet();
        cnt++;
    }
    if (lowercasecheck.checked) {
        allfunc.push(getLowerAlphabet);
        str += getLowerAlphabet();
        cnt++;
    }
    if (symbolscheck.checked) {
        allfunc.push(getrndSymbols);
        str += getrndSymbols();
        cnt++;
    }
    if (numberscheck.checked) {
        allfunc.push(getrndNumbers);
        str += getrndNumbers();
        cnt++;
    }
    console.log(allfunc);
    while (cnt < paaslength) {
        let index = getrndmInteger(0, (allfunc.length - 1));
        console.log(index);
        str += allfunc[index]();
        cnt++;
    }
    console.log(str);
    function shuffleString(str) {
        let arr = str.split("");

        for (let i = arr.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));

            [arr[i], arr[j]] = [arr[j], arr[i]];
        }

        return arr.join("");
    }
    let str1 = shuffleString(str);

    main.value = str1;
    calcStrength();

});
