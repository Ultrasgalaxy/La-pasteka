<?php
header('Content-Type: application/json; charset=utf-8');

function clean($v){ return trim(htmlspecialchars($v)); }

if($_SERVER['REQUEST_METHOD'] !== 'POST'){
  echo json_encode(['success'=>false,'message'=>'Método inválido']); exit;
}

$nombre = clean($_POST['nombre'] ?? '');
$telefono = clean($_POST['telefono'] ?? '');
$direccion = clean($_POST['direccion'] ?? '');
$correo = filter_var($_POST['correo'] ?? '', FILTER_VALIDATE_EMAIL) ? $_POST['correo'] : '';

if(!$nombre || !$telefono || !$direccion){
  echo json_encode(['success'=>false,'message'=>'Faltan datos requeridos']); exit;
}


$cart_json = $_POST['cart'] ?? '[]';
$cart = json_decode($cart_json, true);

$subject = "Nuevo pedido de $nombre";
$body = "Pedido:\n" . print_r($cart, true) . "\nDatos:\n$nombre - $telefono - $direccion - $correo";
@mail('tu@correo.com', $subject, $body);

echo json_encode(['success'=>true,'order_id'=>rand(1000,9999)]);
