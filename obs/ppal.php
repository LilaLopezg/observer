<?php session_start();
if (isset($_SESSION['usuario'])) {
    $us = $_SESSION['usuario'];
} else {
    echo "<title>Error</title>";
    echo "<link rel='stylesheet' href='https://cdn.jsdelivr.net/npm/bootstrap-icons@1.9.1/font/bootstrap-icons.css'>";
    echo "<link rel='stylesheet' href='https://cdn.jsdelivr.net/npm/bootstrap@4.6.2/dist/css/bootstrap.min.css' integrity='sha384-xOolHFLEh07PJGoPkLv1IbcEPTNtaed2xpHsD9ESMhqIYd0nLMwNLD69Npy4HI+N' crossorigin='anonymous'>";
    echo "<div style='margin: 20px 20px 20px 20px;'><div class='alert alert-danger' role='alert'>";
    echo "Ud no posee acceso al sistema !!!";
    echo "<hr><a href='index.html'><button class='btn btn-danger'><i class='bi bi-box-arrow-in-left'> </i>Login</button></a></div></div>";
    die();
}
?>
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="icon" href="img/logo.ico" type="image/x-icon">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous">
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/js/bootstrap.bundle.min.js" integrity="sha384-k6d4wzSIapyDyv1kpU366/PK5hCdSbCRGRCMv+eplOQJWyd1fbcAu9OCUj5zNLiq" crossorigin="anonymous"></script>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
    <link rel="stylesheet" href="css/estilo.css">
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
    <link href="datatables/datatables.min.css" rel="stylesheet">
    <script src="datatables/datatables.min.js"></script>
    <link rel="stylesheet" href="datatables/buttons.bootstrap5.min.css">
    <script src="datatables/dataTables.buttons.min.js"></script>
    <script src="datatables/buttons.bootstrap5.min.js"></script>
    <script src="datatables/pdfmake.min.js"></script>
    <script src="datatables/jszip.min.js"></script>
    <script src="datatables/vfs_fonts.js"></script>
    <script src="datatables/buttons.html5.min.js"></script>
    <script src="datatables/buttons.print.min.js"></script>
    <link rel="stylesheet" href="datatables/buttons.dataTables.css">
    <script src="datatables/buttons.dataTables.js"></script>
    <link rel="stylesheet" href="datatables/dataTables.bootstrap5.css">
    <title>The Observer</title>
</head>

<body>
    <div class="container">
        <div class="row mt-3">
            <div class="col-12">
                <div class="alert" id="titulo-ppal">
                    <p class="text-white h5"><i class="bi bi-search"></i> The Observer</p>
                </div>
            </div>
        </div>
        <div class="row bg-white rounded-2">
            <div class="col-4">
                <?php include 'menu.php'; ?>
            </div>
            <div class="col-8 bg-white rounded-2">
                <!-- buscador -->
                <div class="container border rounded shadow-sm p-0 mb-4 mt-4">
                    <!-- Encabezado -->
                    <div class="text-white px-3 py-2 rounded-top fw-bold" id="titulo">
                        Records retrieved from Scopus
                    </div>

                    <!-- Buscador -->
                    <div class="bg-transparent text-center py-2 fw-bold m-3 rounded-2" >
                        Search
                    </div>
                     
                    <!-- Filtros -->
                    <div class="p-4">
                        <h5 class="text-center mb-4">Filter by</h5>
                        <form>
                            <div class="row mb-3">
                                <div class="col-md-4 mb-3">
                                    <label for="issn" class="form-label fw-semibold">ISSN</label>
                                    <input type="text" class="form-control" id="issn" placeholder="Todos">
                                </div>
                                <div class="col-md-4 mb-3">
                                    <label for="autor" class="form-label fw-semibold">Main Author</label>
                                    <input type="text" class="form-control" id="autor" placeholder="Todos">
                                </div>
                                <div class="col-md-4 mb-3">
                                    <label for="universidad" class="form-label fw-semibold">University</label>
                                    <input type="text" class="form-control" id="universidad" placeholder="Todos">
                                </div>
                            </div>
                            <div class="row">
                                <div class="col-md-4 mb-3">
                                    <label for="ciudad" class="form-label fw-semibold">City</label>
                                    <input type="text" class="form-control" id="ciudad" placeholder="Todos">
                                </div>
                                <div class="col-md-4 mb-3">
                                    <label for="pais" class="form-label fw-semibold">Country</label>
                                    <input type="text" class="form-control" id="pais" placeholder="Todos">
                                </div>
                                <div class="col-md-4 d-flex align-items-end mb-3">
                                    <button type="button" class="btn btn-dark w-100" id="consultar" style="background-color: rgb(97, 178, 213); 
           color: white; 
           border: 2px solid rgb(97, 178, 213);><i class="bi bi-search"></i> Search</button>
                                </div>
                            </div>
                        </form>
                    </div>

                    <div class="bg-light text-end px-3 py-2 rounded-bottom small text-muted">
                        Data obtained from the Scopus API
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal res -->
    <div class="modal fade" id="Mresultados" tabindex="-1" data-bs-backdrop="static" data-bs-keyboard="false" role="dialog" aria-labelledby="modalTitleId" aria-hidden="true">
        <div
            class="modal-dialog modal-dialog-centered modal-xl"
            role="document">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalTitleId">
                        Results
                    </h5>
                    <button
                        type="button"
                        class="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <table class="table" id="restabla" style="font-size: 0.75rem;"></table>
                </div>
                <div class="modal-footer">
                    <button
                        type="button"
                        class="btn btn-secondary"
                        data-bs-dismiss="modal">
                        Close
                    </button>
                </div>
            </div>
        </div>
    </div>
    <!-- Modal Grafica -->
    <div  class="modal fade" id="mgraficas" tabindex="-1" role="dialog" aria-labelledby="modalTitleId" aria-hidden="true">
        <div
            class="modal-dialog modal-xl modal-dialog-centered"
            role="document" style="max-width: 90%"
        >
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalTitleId">
                        Other Charts <br>
                      <p text-align: center;>  Publications </p>
                    </h5>
                    <button
                        type="button"
                        class="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                    ></button>
                </div>
                <div class="modal-body" id="otra_body_modal"></div>
                <div class="modal-footer">
                    <button
                        type="button"
                        class="btn btn-secondary"
                        data-bs-dismiss="modal"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Otras Graficas -->
    <div
        class="modal fade"
        id="Motrasgraficas"
        tabindex="-1"
        role="dialog"
        aria-labelledby="modalTitleId"
        aria-hidden="true"
    >
        <div
            class="modal-dialog modal-lg modal-fullscreen"
            role="document"
        >
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalTitleId">
                        Modal title
                    </h5>
                    <button
                        type="button"
                        class="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                    ></button>
                </div>
                <div class="modal-body">Body</div>
                <div class="modal-footer">
                    <button
                        type="button"
                        class="btn btn-secondary"
                        data-bs-dismiss="modal"
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Modal indicadores -->
    <div
        class="modal fade"
        id="MIndicadores"
        tabindex="-1"
        role="dialog"
        aria-labelledby="modalTitleId"
        aria-hidden="true"
    >
        <div
            class="modal-dialog modal-xl modal-dialog-centered"
            role="document"
        >
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="modalTitleId">
                    </h5>
                    <button
                        type="button"
                        class="btn-close"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                    ></button>
                </div>
                <div class="modal-body"></div>
                <div class="modal-footer">
                    <button
                        type="button"
                        class="btn btn-secondary"
                        data-bs-dismiss="modal">
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Agrega esto antes de tu script js/code.js -->
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="js/code.js"></script>
</body>

</html>