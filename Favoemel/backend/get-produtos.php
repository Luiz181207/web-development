<?php
//CORS:
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$host = "localhost";
$banco = "favoemel";
$user = "root";
$senha = "Luiz_1234";


try{
    $pdo = new PDO("mysql:host=$host; dbname=$banco", $user, $senha);

    $sql = $pdo->query("SELECT id, produto, preco, estoque FROM produtos ORDER BY id");

    $dados = $sql->fetchALL(PDO::FETCH_ASSOC);
    echo json_encode($dados);
} catch(PDOException $e) {
    echo json_encode(["erro" => $e->getMessage()]);
}
?>