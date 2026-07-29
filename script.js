document.getElementById("resultForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name = document.getElementById("name").value;
    let reg = document.getElementById("regno").value;

    let java = Number(document.getElementById("java").value);
    let html = Number(document.getElementById("html").value);
    let css = Number(document.getElementById("css").value);

    let total = java + html + css;
    let average = total / 3;

    let result;
    let grade;

    if(java>=35 && html>=35 && css>=35){

        result="PASS";

        if(average>=90){
            grade="A+";
        }
        else if(average>=80){
            grade="A";
        }
        else if(average>=70){
            grade="B";
        }
        else if(average>=60){
            grade="C";
        }
        else{
            grade="D";
        }

    }
    else{
        result="FAIL";
        grade="-";
    }

    document.getElementById("output").style.display="block";

    document.getElementById("output").innerHTML=`

    <h2>Student Result</h2>

    <p><b>Name :</b> ${name}</p>
    <p><b>Register No :</b> ${reg}</p>
    <p><b>Java :</b> ${java}</p>
    <p><b>HTML :</b> ${html}</p>
    <p><b>CSS :</b> ${css}</p>
    <p><b>Total :</b> ${total}</p>
    <p><b>Average :</b> ${average.toFixed(2)}</p>
    <p><b>Grade :</b> ${grade}</p>
    <p><b>Result :</b> ${result}</p>

    `;
});
