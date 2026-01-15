var users = [
    {
        name: "Sir Mutahir",
        role: "Instructor",
        email: "mutahir.dev@gmail.com",
        img: "https://avatars.githubusercontent.com/u/121317971?v=4"
    },
    {
        name: "Aashir",
        role: "Web & App Student",
        email: "Aashir.ui@gmail.com",
        img: "https://randomuser.me/api/portraits/men/46.jpg"
    },
    {
        name: "Abdul Wahab",
        role: "Web & App Student",
        email: "awahab.js@gmail.com",
        img: "https://randomuser.me/api/portraits/men/57.jpg"
    },
    {
        name: "Ahmed",
        role: "Web & App Student",
        email: "ahmed.js@gmail.com",
        img: "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740&q=80"
    },
    {
        name: "Arsalan",
        role: "Web & App Student",
        email: "arsalan.js@gmail.com",
        img: "https://cdn-icons-png.flaticon.com/512/219/219983.png"
    },
    {
        name: "Sami",
        role: "Web & App Student",
        email: "sami.js@gmail.com",
        img: "https://img.freepik.com/premium-vector/minimalist-user-vector-icon-illustration_547110-2552.jpg"
    },
    {
        name: "Arsalan",
        role: "Web & App Student",
        email: "arsalan.js@gmail.com",
        img: "https://cdn-icons-png.flaticon.com/512/219/219983.png"
    },
    {
        name: "Arsalan",
        role: "Web & App Student",
        email: "arsalan.js@gmail.com",
        img: "https://cdn-icons-png.flaticon.com/512/219/219983.png"
    }
];

var currentNumber = 0;

var profileImg = document.querySelector(".profile-img");
var profileName = document.querySelector(".profile-name");
var profileRole = document.querySelector(".profile-role");
var profileEmail = document.querySelector(".profile-email");

var btnBack = document.querySelector(".Previous");
var btnNext = document.querySelector(".Next");

function showProfile() {
    profileImg.src = users[currentNumber].img;
    profileName.textContent = users[currentNumber].name;
    profileRole.textContent = users[currentNumber].role;
    profileEmail.textContent = users[currentNumber].email;
}

showProfile();

btnNext.addEventListener("click", function () {
    currentNumber++;

    if (currentNumber >= users.length) {
        currentNumber = 0;
    }

    showProfile();
});

btnBack.addEventListener("click", function () {
    currentNumber--;

    if (currentNumber < 0) {
        currentNumber = users.length - 1;
    }

    showProfile();
});
