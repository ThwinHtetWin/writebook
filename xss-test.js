const userInput = getUserDataFromSomewhere(); // simulate tainted input
$('#content').html(userInput); // should trigger
