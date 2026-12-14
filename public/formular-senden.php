<?php
// Kontaktformular → E-Mail an info@kopten-bw.de (läuft auf dem IONOS-Webspace, PHP 7.4+)
// Spam-Schutz ohne Google: verstecktes Feld, Mindest-Ausfülldauer, Limit pro IP.

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

const TO_ADDRESS   = 'info@kopten-bw.de';
const FROM_ADDRESS = 'info@kopten-bw.de'; // muss eine Adresse der eigenen Domain sein
const MAX_PER_HOUR = 5;

function reply($code, $ok, $message) {
  http_response_code($code);
  echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
  exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') reply(405, false, 'Nur POST erlaubt.');

$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) reply(400, false, 'Ungültige Anfrage.');

function field($data, $key, $max) {
  $v = isset($data[$key]) && is_string($data[$key]) ? trim($data[$key]) : '';
  return mb_substr($v, 0, $max, 'UTF-8');
}
// Für Kopfzeilen: keine Zeilenumbrüche (verhindert Header-Injection)
function oneLine($s) { return trim(preg_replace('/[\r\n\t]+/', ' ', $s)); }

$name    = oneLine(field($data, 'name', 100));
$email   = oneLine(field($data, 'email', 254));
$subject = oneLine(field($data, 'subject', 150));
$message = field($data, 'message', 5000);
$consent = ($data['consent'] ?? false) === true;
$honey   = field($data, 'website', 200);
$started = (int)($data['startedAt'] ?? 0);

// Bots: verstecktes Feld ausgefüllt oder Formular in unter 3 Sekunden abgeschickt → still "Erfolg" melden
$elapsed = (int)(microtime(true) * 1000) - $started;
if ($honey !== '' || $started <= 0 || $elapsed < 3000) reply(200, true, 'Vielen Dank!');

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || mb_strlen($message, 'UTF-8') < 3 || !$consent) {
  reply(422, false, 'Bitte prüfen Sie Ihre Eingaben.');
}

// Limit: höchstens MAX_PER_HOUR Nachrichten pro IP und Stunde
$ipHash = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . '|kopten-bw');
$rateFile = rtrim(sys_get_temp_dir(), '/') . '/kopten-kontakt-' . substr($ipHash, 0, 24);
$now = time();
$hits = [];
if (is_file($rateFile)) {
  $hits = array_filter(array_map('intval', explode(',', (string)@file_get_contents($rateFile))), function ($t) use ($now) { return $t > $now - 3600; });
}
if (count($hits) >= MAX_PER_HOUR) reply(429, false, 'Zu viele Nachrichten. Bitte versuchen Sie es später erneut.');
$hits[] = $now;
@file_put_contents($rateFile, implode(',', $hits), LOCK_EX);

$mailSubject = 'Kontaktformular: ' . ($subject !== '' ? $subject : 'Neue Nachricht von ' . $name);
$body = "Neue Nachricht über das Kontaktformular auf kopten-bw.de\n"
      . "------------------------------------------------------\n\n"
      . "Name:    $name\n"
      . "E-Mail:  $email\n"
      . "Betreff: " . ($subject !== '' ? $subject : '–') . "\n"
      . "Datum:   " . date('d.m.Y H:i') . "\n\n"
      . "Nachricht:\n$message\n\n"
      . "------------------------------------------------------\n"
      . "Antworten Sie einfach auf diese E-Mail, um $name zu schreiben.\n";

$headers = [
  'From: =?UTF-8?B?' . base64_encode('Webseite kopten-bw.de') . '?= <' . FROM_ADDRESS . '>',
  'Reply-To: ' . $email,
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  'Content-Transfer-Encoding: 8bit',
];

$sent = mail(TO_ADDRESS, mb_encode_mimeheader($mailSubject, 'UTF-8', 'B'), $body, implode("\r\n", $headers), '-f' . FROM_ADDRESS);
if (!$sent) reply(500, false, 'Die Nachricht konnte gerade nicht gesendet werden.');

reply(200, true, 'Vielen Dank! Ihre Nachricht wurde gesendet.');
