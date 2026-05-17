<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css">
<br><hr>
<nav class="nav flex-column nav-underline mt-5 ms-3">
    <li class="nav-item dropdown">
        <a class="nav-link dropdown-toggle text-primary-emphasis" data-bs-toggle="dropdown" href="#" role="button" aria-expanded="false"><i class="bi bi-table"></i> Records</a>
        <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="ppal.php">Scopus Records</a></li>
        </ul>
    </li>

    <li class="nav-item dropdown">
        <a class="nav-link dropdown-toggle text-primary-emphasis" data-bs-toggle="dropdown" href="#" role="button" aria-expanded="false"><i class="bi bi-bar-chart-fill"></i> Charts</a>
        <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#" id="gpais">Publications by Country</a></li>
            <li><a class="dropdown-item" href="#" id='otrasg'>Other Queries</a></li>
        </ul>
    </li>

    
    <li class="nav-item dropdown">
        <a class="nav-link dropdown-toggle text-primary-emphasis" data-bs-toggle="dropdown" href="#" role="button" aria-expanded="false"><i class="bi bi-graph-up-arrow"></i> Indicators</a>
        <ul class="dropdown-menu">
            <li><a class="dropdown-item" href="#" id="ind_cual">Qualitative Indicators</a></li>
            <li><a class="dropdown-item" href="#" id="ind_cuan">Quantitative Indicators</a></li>
            <li><a class="dropdown-item" href="#" id="ind_col">Collaboration Indicators</a></li>
        </ul>
    </li>
    <br><hr>
    <div class="row p-3 mt-5" >
        <a href="logout.php" style="display:block; text-align:center;
            background-color: rgb(125, 180, 119);
            color:white;
            border:2px solid rgb(125, 180, 119);
            padding: .375rem .75rem;
            border-radius: .375rem;
            text-decoration:none;"></i> Log Out</a>
    </div>
</nav>
<style>
    li .dropdown-item:hover{
        background-color: rgb(19,55,87);
        color: white;
    }
</style>