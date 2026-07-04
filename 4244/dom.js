
document.getElementById("heading1").innerHTML = "DOM is awesome";


let p = document.getElementById("paragraph1");
p.innerHTML = "cool";


function addRow() {

    let table = document.getElementById("table1");

    let newrow = table.insertRow();

    let cell1 = newrow.insertCell(0);
    let cell2 = newrow.insertCell(1);
    let cell3 = newrow.insertCell(2);

    cell1.innerHTML = "3";
    cell2.innerHTML = "JJJ";
    cell3.innerHTML = "20";
}


addRow();

console.log(document);
