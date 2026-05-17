<html>
    <head>
    <script src="https://unpkg.com/sweetalert/dist/sweetalert.min.js"></script>
    <link rel="stylesheet" href="css/mensajes.css">
    </head>
<body>    
<?php
include 'conexion.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $username = $_POST['user'];
    $password = $_POST['pass'];

    if (empty($username) || empty($password)) {
        echo '<script>
            swal({
                icon: "warning",
                title: "Warning",
                text: "Username and password are required.",
                button: "Accept"
            }).then(() => {
                window.location.href = "index.html";
            });
        </script>';
        exit;
    } else {
        // Consulta segura usando prepared statements
        $stmt = $con->prepare("SELECT * FROM usuarios WHERE correo = ?");
        $stmt->bind_param("s", $username);
        $stmt->execute();
        $result = $stmt->get_result();

        if ($row = $result->fetch_assoc()) {
            // Verifica la contraseña (ajusta según tu método de almacenamiento)
            if ($password == $row['contrasena']) {
                // Inicio de sesión exitoso
                session_start();
                $_SESSION['usuario'] = $row['nombre'];
                echo '<script>
                    swal({
                        icon: "success",
                        title: "Welcome",
                        text: "Login successful.",
                        button: "Continue"
                    }).then(() => {
                        window.location.href = "ppal.php";
                    });
                </script>';
            } else {
                // Contraseña incorrecta
                echo '<script>
                    swal({
                        icon: "error",
                        title: "Error",
                        text: "Incorrect password.",
                        button: "Try again"
                    }).then(() => {
                        window.location.href = "index.html";
                    });
                </script>';
            }
        } else {
            // Usuario no encontrado
            echo '<script>
                swal({
                    icon: "error",
                    title: "Error",
                    text: "User not found.",
                    button: "Try again"
                }).then(() => {
                    window.location.href = "index.html";
                });
            </script>';
        }
        $stmt->close();
    }
}
?>
    
</body>
</html>
