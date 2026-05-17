<?php
session_start(); // Inicia la sesión
session_destroy(); // Destruye la sesión actual
// Elimina todas las variables de sesión
$_SESSION = array();
header("Location: index.html");
exit();
?>