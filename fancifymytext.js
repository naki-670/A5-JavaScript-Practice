function bigger() {
    // alert("Hello, world!");

    // Modify your JS code so that when the user clicks "Bigger", the text in the text area will get larger.
    // Make sure your text area has an id attribute so your JS code can talk to it.
    // Modify your JS function so that it now changes the text area's font size to 24pt .
    document.getElementById("user_field").style.fontSize = "24pt";
}

function changeStyle() {
    var textArea = document.getElementById("user_field");

    if (document.getElementById("fs-button").checked) {
        textArea.style.fontWeight = "bold";
        textArea.style.color = "blue";
        textArea.style.textDecoration = "underline";
    } else if (document.getElementById("bb-button").checked) {
        textArea.style.fontWeight = "normal";
        textArea.style.color = "black";
        textArea.style.textDecoration = "none";
    }
}

function mooChanges() {
    var textArea = document.getElementById("user_field");
    var text = textArea.value;
    
    // Uppercase all the text
    text = text.toUpperCase();
    
    // Split the text into sentences (using period as delimiter) to look for last word of each sentence
    var sentences = text.split(".");
    
    // Add "-Moo" to the last word of each sentence
    for (var i = 0; i < sentences.length; i++) {
        // Trim whitespace and check if sentence is not empty
        if (sentences[i].trim().length > 0) {
            // Add "-Moo" to the end of the sentence
            sentences[i] = sentences[i].trim() + "-Moo";
        }
    }
    
    // Put the sentences back together using ". "
    text = sentences.join(". ");
    
    // Update user text that ends all the sentences with Moo
    textArea.value = text;
}


