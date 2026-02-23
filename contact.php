<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact Us - PropZone</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <h1>Contact Us</h1>
  <form action="contact_process.php" method="POST" class="contact-form">
    <label>Name:</label>
    <input type="text" name="name" required>

    <label>Email:</label>
    <input type="email" name="email" required>

    <label>Message:</label>
    <textarea name="message" required></textarea>

    <button type="submit" class="btn">Send Message</button>
  </form>
</body>
</html>
