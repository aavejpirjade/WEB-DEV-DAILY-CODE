const students = [
  {
    "s name": "Aavej Pirjade",
    roll: 150,
    dept: "Computer Engg",
    college: "AG Patil polytechnic",
    address: {
      city: "Solapur",
      dist: "Maharashtra",
    },
  },

  {
    "s name": "Aklak Pirjade",
    roll: 151,
    dept: "AI and ML",
    college: "DY Patil polytechnic",
    address: {
      city: "Pune",
      dist: "Maharashtra",
    },
  },

  {
    "s name": "Sam King",
    roll: 152,
    dept: "Computer Engg",
    college: "SPM polytechnic",
    address: {
      city: "Solapur",
      dist: "Maharashtra",
    },
  },

  {
    "s name": "Sai Kallyanshtti",
    roll: 153,
    dept: "AI and DS Engg",
    college: "NK Orchid Institute",
    address: {
      city: "Mumbai",
      dist: "Maharashtra",
    },
  },
];

let box = document.getElementById("card");

for (let student of students) {
  box.innerHTML += `
  <div class="card">
<h2> Student Information </h2>
<p> <strong>Name: </strong> ${student["s name"]} </p>
<p> <strong>Roll: </strong> ${student.roll} </p>
<p> <strong>Department: </strong> ${student.dept} </p>
<p> <strong>College: </strong> ${student.college} </p>
<p> <strong>City: </strong> ${student.address.city} </p>
<p> <strong>District: </strong> ${student.address.dist} </p>
<br>
<hr>
</div>
`;
}
