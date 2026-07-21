<?php
// ============================================
// Get the data sent from the form via POST
// ============================================

// $_POST[] → collects data sent from the HTML form
// trim()   → removes extra spaces from the beginning and end
$firstname = trim($_POST['firstname']);
$lastname  = trim($_POST['lastname']);
$message   = trim($_POST['message']);


// ============================================
// Validate — check if fields are not empty
// ============================================

if (empty($firstname) || empty($lastname) || empty($message)) {
    // If any field is empty, stop and show error
    die("❌ Error: All fields are required.");
}


// ============================================
// Format the message to save into the file
// ============================================

// date() → gets the current date and time
$date = date('Y-m-d H:i:s');

// Build the text line to save
// \n → moves to the next line
$entry = "-----------------------------\n";
$entry .= "Date    : $date\n";
$entry .= "Name    : $firstname $lastname\n";
$entry .= "Message : $message\n";
$entry .= "-----------------------------\n\n";


// ============================================
// Save the message into messages.txt
// ============================================

// file_put_contents() → writes text into a file
// FILE_APPEND         → adds to the end, does not overwrite
// __DIR__             → current folder path
$file = __DIR__ . '/messages.txt';

file_put_contents($file, $entry, FILE_APPEND);


// ============================================
// Redirect back to the form with a success message
// ============================================

// header() → redirects the browser to another page
header("Location: index.html?status=success");
exit;
?>
