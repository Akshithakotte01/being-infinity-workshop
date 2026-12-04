var c=[
    {
        "user":"John",
        "gender":"Male",
        "image":"john.png"

    },
    {
        "user":"jane",
        "gender":"Female",
        "image":"jane.png"
    }
]
var constid=0;
function toggleUser(){
    constid=(constid+1)%c.length;
    var userImage=document.getElementById("userimage");
    var username=document.getElementById("username");
    var userid=document.getElementById("userid");
    userImage.src=c[constid].image;
    username.innerHTML=c[constid].user;
    userid.innerHTML=c[constid].gender;

}
function randomuser(){
    fetch("https://www.randomuser.me/api")
    .then(function (res){
        return res.json();
    })
    .then(function (data){
         var userImage=document.getElementById("userimage");
        var username=document.getElementById("username");
        var userid=document.getElementById("userid");
        userImage.src=data.results[0].picture.large;
        username.innerHTML=data.results[0].name.first+ " " + data.results[0].name.last;
        userid.innerHTML=data.results[0].gender;

    })
    .catch(function(err)
    {
console.log(err);
    })
}
function MyRandomUser()
{
    fetch("/api/users/randomuser")
    .then(function (res){
        return res.json();
    })

    .then(function (users){
         var userImage=document.getElementById("userimage");
        var username=document.getElementById("username");
        var userid=document.getElementById("userid");
        userImage.src=users.image
        username.innerHTML=users.name
        userid.innerHTML=users.gender

})
}