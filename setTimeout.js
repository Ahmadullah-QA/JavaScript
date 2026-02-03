// setTimeout in javascript

function one() {
    setTimeout(() => {
        console.log("loading data...");
    }, 5000);
}
function two() {
    setTimeout(() => {
    console.log("data loaded");
    }, 2000);
}
one();
two();

