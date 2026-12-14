<?php
//CORS:
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$host = "localhost";
$banco = "favoemel";
$user = "root";
$senha = "Luiz_1234";

$body = json_decode(file_get_contents("php://input"), true);

try {
    $pdo = new PDO("mysql:host=$host; dbname=$banco", $user, $senha);

    $sql = $pdo->prepare("INSERT INTO produtos (produto, preco, estoque)
                            VALUES (?,?,?)");
    $sql->execute([$body["produto"], $body["preco"], $body["estoque"]]);
    echo json_encode(["status" => "sucess", "id"]);
} catch(PDOException $e) {
    echo json_encode(["erro" => "Falha ao salvar!"]);

}
?>