document.getElementById("form").onsubmit = function(e){

e.preventDefault();

let p=document.getElementById("photo").files[0];
let s=document.getElementById("sign").files[0];

document.getElementById("result").innerHTML=`

<h2 style="color:green;">Registration Successful</h2>

<p><b>Name :</b> ${fname.value} ${lname.value}</p>

<p><b>Father :</b> ${father.value}</p>

<p><b>Mother :</b> ${mother.value}</p>

<p><b>DOB :</b> ${dob.value}</p>

<p><b>Phone :</b> ${phone.value}</p>

<p><b>Email :</b> ${email.value}</p>

<h3>Educational Details</h3>

<table>

<tr>
<th>Course</th>
<th>Board</th>
<th>Year</th>
</tr>

<tr>
<td>${course.value}</td>
<td>${board.value}</td>
<td>${year.value}</td>
</tr>

<tr>
<td>${course1.value}</td>
<td>${board1.value}</td>
<td>${year1.value}</td>
</tr>

<tr>
<td>${course2.value}</td>
<td>${board2.value}</td>
<td>${year2.value}</td>
</tr>

</table>

<h3>Photo</h3>

<img id="p">

<h3>Signature</h3>

<img id="sg">

`;

if(p){
document.getElementById("p").src=URL.createObjectURL(p);
}

if(s){
document.getElementById("sg").src=URL.createObjectURL(s);
}

};