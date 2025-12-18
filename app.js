function talk(){
var know = {
"Who are you" : "Hello, I am Chatbot Created Cy Santhu ",
"How are you" : "Good :),What about you",
"I need a help": "Yeah,Tell Me What Can I Do For ..!",
"What Do You Want" : "Please Give us A Follow & Like.",
"Your followers" : "I have my family of 5000 members, i don't have follower ,have supportive Famiy ",
"ok" : "Thank You So Much ",
"Bye" : "Okay! Will meet soon.."
};
var user = document.getElementById('userBox').value;
document.getElementById('chatLog').innerHTML = user + "<br>";
if (user in know) {
document.getElementById('chatLog').innerHTML = know[user] + "<br>";
}else{
document.getElementById('chatLog').innerHTML = "Sorry,I didn't understand <br>";
}
}