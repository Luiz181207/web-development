<?php
//CORS:
header("Access-Control-Allow-Origin: *");
header("Content_type: application/json");

$host = "localhost";
$banco = "favoemel";
$user = "root";
$senha = "Luiz_1234";

$body = json_decode(file_get_contents("php://input"), true);

try{
    $pdo = new PDO("mysql:host=$host; dbname=$banco", $user, $senha);

    $sql = $pdo->prepare("UPDATE produtos SET produto = ?, preco = ?, estoque = ? WHERE id = ?");
    $sql->execute([$body["produto"], $body["preco"], $body["estoque"], $body["id"]]);
    echo json_encode(["mensagem" => "Produto atualizado!"]);
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(["erro" => "Falha ao Atualizar!"]);
}
?>