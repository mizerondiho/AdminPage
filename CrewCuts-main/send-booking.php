<?php
header('Content-Type: application/json');

function clean_value($value) {
    return trim(strip_tags((string) $value));
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['message' => 'Invalid request method.']);
    exit;
}

if (clean_value($_POST['website'] ?? '') !== '') {
    http_response_code(400);
    echo json_encode(['message' => 'The request could not be sent.']);
    exit;
}

$name = clean_value($_POST['name'] ?? '');
$phone = clean_value($_POST['phone'] ?? '');
$email = clean_value($_POST['email'] ?? '');
$date = clean_value($_POST['date'] ?? '');
$service = clean_value($_POST['service'] ?? '');
$barber = clean_value($_POST['barber'] ?? '');
$details = clean_value($_POST['details'] ?? '');
$recipient = clean_value($_POST['recipient'] ?? '');
$subject = clean_value($_POST['subject'] ?? 'Crew Cuts appointment request');

if ($name === '' || $phone === '' || $date === '' || $service === '') {
    http_response_code(422);
    echo json_encode(['message' => 'Please complete the required fields.']);
    exit;
}

if (!filter_var($recipient, FILTER_VALIDATE_EMAIL)) {
    http_response_code(503);
    echo json_encode(['message' => 'Booking email is not configured. Please call the shop.']);
    exit;
}

$body = "New appointment request\n\n";
$body .= "Name: {$name}\n";
$body .= "Telephone: {$phone}\n";
$body .= "Email: " . ($email !== '' ? $email : 'Not provided') . "\n";
$body .= "Preferred date: {$date}\n";
$body .= "Service: {$service}\n";
$body .= "Preferred barber: " . ($barber !== '' ? $barber : 'No preference') . "\n";
$body .= "Details: " . ($details !== '' ? $details : 'Not provided') . "\n";

$headers = "From: Crew Cuts Website <noreply@localhost>\r\n";
if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $headers .= "Reply-To: {$email}\r\n";
}
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

if (!mail($recipient, $subject, $body, $headers)) {
    http_response_code(502);
    echo json_encode(['message' => 'The email service is unavailable. Please call the shop.']);
    exit;
}

echo json_encode(['message' => 'Your request was sent. Call the shop to confirm availability.']);
