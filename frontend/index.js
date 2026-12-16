// alert("hello from js");

var users = [
    {
        name: "john doe",
        gender: "male",
        image: "john.png"
    },
    {
        name: "jane",
        gender: "female",
        image: "jane.png"
    }
];

var currId = 0;

function toggleUser() {
    currId = 1 - currId;

    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");
    var userImage = document.getElementById("user-image");

    userName.innerHTML = users[currId].name;
    userGender.innerHTML = users[currId].gender;
    userImage.src = users[currId].image;
}
function randomUser(){
    fetch("https://randomuser.me/api/")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var userName = document.getElementById("user-name");
        var userGender = document.getElementById("user-gender");
        var userImage = document.getElementById("user-image");

        userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
        userGender.innerHTML = data.results[0].gender;
        userImage.src = data.results[0].picture.large;
    })
    .catch(function(err){
        console.log("Error occurred:"+err);
    });
}