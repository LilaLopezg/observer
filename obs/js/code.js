// Document ready function
    $(document).ready(function() {
        const year_aut = [
        "<=1990", "1991", "1992", "1993", "1994", "1995", "1996", "1997", "1998", "1999",
        "2000", "2001", "2002", "2003", "2004", "2005", "2006", "2007", "2008", "2009",
        "2010", "2011", "2012", "2013", "2014", "2015", "2016", "2017", "2018", "2019",
        "2020", "2021", "2022", "2023", "2024"
        ];

        const cant_aut = [
        2283, 161, 250, 245, 309, 283, 315, 381, 371, 403,
        437, 358, 578, 833, 969, 1182, 1541, 1860, 2519, 2686,
        3289, 3580, 3905, 4042, 4875, 5869, 7120, 8302, 9336, 10233,
        12665, 12531, 12121, 12196, 12862
        ];
        const paises = ["colombia", "argentina", "chile", "venezuela", "uruguay", "peru", "paraguay", "ecuador", "bolivia", "brasil"];
        const cant_paises = [222314, 364887, 294732, 62379, 37979, 84941, 6336, 64971, 9381, 1648191];
        //pub x años
        const anios = [
            "<=1999", "2000", "2001", "2002", "2003", "2004", "2005", "2006",
            "2007", "2008", "2009", "2010", "2011", "2012", "2013", "2014", "2015",
            "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025"
        ];

        const publicaciones = [
            5824, 824, 759, 910, 1048, 1243, 1474, 2028,
            2458, 3580, 4017, 4779, 5409, 6425, 7005, 5720, 9471,
            11025, 12324, 13706, 15641, 17540, 18551, 18053,
            18175, 18804, 6786
        ];
        //
        const universidades = [
            "U. Nacional de Colombia", "U. de Antioquia", "U. de los Andes",
            "Pontificia U. Javeriana", "U. de Medellin", "U. de Cartagena",
            "U. de Manizales", "U. de Cordoba", "U. del Cauca", 
            "U. Dist. Francisco Jose de C.", "U. Libre", "U. de la Sabana",
            "UPTC", "U. Autonoma de Colombia", "U. del Magdalena",
            "U. del Tolima", "U. de Pamplona", "U. Santo Tomas",
            "U. de la Salle", "U. del Atlantico", "UNAB",
            "U. Externado de Colombia", "U. de Sucre", "U. de los Llanos",
            "U. de la Guajira"
        ];

        const pubxUni = [
            36296, 19665, 28702,
            4527, 1938, 2883,
            758, 1991, 2586,
            3438, 1557, 3819,
            2930, 56, 1647,
            1563, 1063, 1807,
            1169, 2104, 1243,
            1032, 844, 706,
            486
        ];
        // tipo de documentos
        const tiposDoc = [
            "ar - Article", "bk - Book", "ch - Book Chapter", "cp - Conference Paper",
            "cr - Conference Review", "ed - Editorial", "er - Erratum", "le - Letter",
            "no - Note", "re - Review", "sh - Short Survey"
        ];

        const canttd = [
            165854, 332, 5895, 27170,
            1, 3074, 827, 3051,
            1908, 13299, 596
        ];
// arrays para area
        const codArea = [
            "AGRI", "ARTS", "BIOC", "BUSI", "CENG", "CHEM", "COMP", "DECI", "DENT",
            "EART", "ECON", "ENER", "ENGI", "ENVI", "HEAL", "IMMU", "MATE", "MATH",
            "MEDI", "NEUR", "NURS", "PHAR", "PHYS", "PSYC", "SOCI", "VETE", "MULT"
        ];

        const areas = [
            "Agricultural and Biological Sciences", "Arts and Humanities", "Biochemistry, Genetics and Molecular Biology",
            "Business, Management and Accounting", "Chemical Engineering", "Chemistry", "Computer Science", "Decision Sciences",
            "Dentistry", "Earth and Planetary Sciences", "Economics, Econometrics and Finance", "Energy",
            "Engineering", "Environmental Science", "Health Professions", "Immunology and Microbiology",
            "Materials Science", "Mathematics", "Medicine", "Neuroscience", "Nursing",
            "Pharmacology, Toxicology and Pharmaceutics", "Physics and Astronomy", "Psychology",
            "Social Sciences", "Veterinary", "Multidisciplinary"
        ];

        const cantarea = [
            30531, 12734, 17618, 8930, 9531, 12482, 24579, 4079, 1556, 10104,
            6493, 9937, 35391, 16136, 3925, 7716, 13068, 15391, 58985, 3341,
            4138, 5414, 21895, 6034, 31784, 3412, 5243
        ];

        const anios_autor = [
            "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016", "2015",
            "2014", "2013", "2012", "2011", "2010", "2009", "2008", "2007", "2006", "2005",
            "2004", "2003", "2002", "2001", "2000", ">=1999"
        ];

        const cantAutores = [
            18817, 18187, 18057, 18552, 17545, 15641, 13706, 12324, 11025, 9471,
            8548, 7665, 6813, 5847, 5014, 4367, 3666, 2569, 2288, 1649,
            1413, 1197, 1066, 861, 894, 8441
        ];

        console.log('Listo el DOM');
//tablas
        $('#consultar').click(function(e) {
            e.preventDefault();
            console.log('Botón consultar presionado');
            var issn = $('#issn').val();
            var autor = $('#autor').val();
            var universidad = $('#universidad').val();
            var ciudad = $('#ciudad').val();
            var pais = $('#pais').val();

            // Construir la consulta para SCOPUS
            var query = [];
            if (issn) query.push('ISSN(' + issn + ')');
            if (autor) query.push('AUTHLASTNAME(' + autor + ')');
            if (universidad) query.push('AFFIL(' + universidad + ')');
            if (ciudad) query.push('AFFILCITY(' + ciudad + ')');
            if (pais) query.push('AFFILCOUNTRY(' + pais + ')');
            var queryString = query.length ? query.join(' AND ') : 'ALL(a)';

            $.ajax({
                url: 'https://api.elsevier.com/content/search/scopus?query=' + encodeURIComponent(queryString) + '&count=100',
                method: 'GET',
                headers: {
                    'X-ELS-APIKey': 'aaaa82893fd3bffcd09c32b67981081c'
                },
                success: function(response) {
                    // Limpiar la tabla
                    $('#restabla').empty();

                    // Verificar si hay resultados
                    var entries = response['search-results'] && response['search-results'].entry ? response['search-results'].entry : [];
                    if (!entries.length) {
                        $('#restabla').html('<div class="alert alert-warning">No se encontraron resultados.</div>');
                        return;
                    }

                    // Construir encabezado de la tabla
                    var table = '<thead><tr>' +
                        '<th>Title</th>'  +
                        '<th>Authors</th>' +
                        '<th>Journal</th>' +
                        '<th>Year</th>' +
                        '<th>ISSN</th>' +
                        '<th>Volumen</th>' +
                        '<th>Issue</th>' +
                        '<th>Pages</th>' +
                        '<th>City</th>' +
                        '<th>Country</th>' +
                        '<th>DOI</th>' +
                        '</tr></thead><tbody>';

                    // Llenar filas
                    entries.forEach(function(item) {
                        var title = item['dc:title'] || '';
                        var authors = '';
                        if (item['author'] && Array.isArray(item['author'])) {
                            authors = item['author'].map(function(a) {
                                return a['authname'] || a['ce:indexed-name'] || '';
                            }).join(', ');
                        } else if (item['dc:creator']) {
                            authors = item['dc:creator'];
                        }

                        var journal = item['prism:publicationName'] || '';
                        var year = item['prism:coverDate'] ? item['prism:coverDate'].substring(0, 4) : '';
                        var issn = item['prism:issn'] || '';
                        var volume = item['prism:volume'] || '';
                        var issue = item['prism:issueIdentifier'] || '';
                        var pages = item['prism:pageRange'] || '';
                        var city = (item['affiliation'] && item['affiliation'][0] && item['affiliation'][0]['affiliation-city']) ? item['affiliation'][0]['affiliation-city'] : '';
                        var country = (item['affiliation'] && item['affiliation'][0] && item['affiliation'][0]['affiliation-country']) ? item['affiliation'][0]['affiliation-country'] : '';
                        var doi = item['prism:doi'] || '';
                        
                        table += '<tr>' +
                            '<td>' + title + '</td>' +
                            '<td>' + authors + '</td>' +
                            '<td>' + journal + '</td>' +
                            '<td>' + year + '</td>' +
                            '<td>' + issn + '</td>' +
                            '<td>' + volume + '</td>' +
                            '<td>' + issue + '</td>' +
                            '<td>' + pages + '</td>' +
                            '<td>' + city + '</td>' +
                            '<td>' + country + '</td>' +
                            '<td>' + doi + '</td>' +
                            '</tr>';
                    });

                    table += '</tbody>';
                    $('#restabla').html(table);
                    mostrarTabla();
                },
                error: function(xhr, status, error) {
                    $('#restabla').html('<div class="alert alert-danger">Error when querying the Scopus API.</div>');
                }
            });
            // Mostrar el modal
            var modal = new bootstrap.Modal(document.getElementById('Mresultados'));
            modal.show();
        });
    
function mostrarTabla(){
    if ($.fn.DataTable.isDataTable('#restabla'))
        $('#restabla').DataTable().clear().destroy();

    $('#restabla').DataTable({
            "buttons": [{
                    "extend": 'copy',
                    "text": 'Copy'
                },
                'csv', 'excel', 'pdf', {
                    "extend": 'print',
                    "text": 'Print'
                }
            ],
            "layout": {
                "topStart": 'buttons',
                "top2Start": 'pageLength'
            },
            "language": {
                "sProcessing": "Processing...",
                "sLengthMenu": "Show _MENU_ records",
                "sZeroRecords": "No results found",
                "sEmptyTable": "No data available in this table",
                "sInfo": "Showing records from _START_ to _END_ of a total of _TOTAL_ recordss",
                "sInfoEmpty": "Showing records from 0 to 0 of a total of 0 records",
                "sInfoFiltered": "(filtered of a total of _MAX_ records)",
                "sInfoPostFix": "",
                "sSearch": "Search:",
                "sUrl": "",
                "sInfoThousands": ",",
                "sLoadingRecords": "Loading...",
                "oPaginate": {
                    "sFirst": "First",
                    "sLast": "Last",
                    "sNext": "Next",
                    "sPrevious": "Previous"
                },
                "buttons": {
                    "copy": "Copiar",
                    "colvis": "Visibilidad"
                },
                "oAria": {
                    "sSortAscending": ": Activar para ordenar la columna de manera ascendente",
                    "sSortDescending": ": Activar para ordenar la columna de manera descendente"
                }
            }
        });
}
// graficas
document.getElementById('gpais').addEventListener('click', function() {
    var totalResults = 0;
    var colombiaResults = 0;

    var totalPromise = $.ajax({
        url: 'https://api.elsevier.com/content/search/scopus?query=all(\'*\')&count=0',
        method: 'GET',
        headers: {
            'X-ELS-APIKey': 'aaaa82893fd3bffcd09c32b67981081c'
        }
    });

    var colombiaPromise = $.ajax({
        url: 'https://api.elsevier.com/content/search/index:scopus?query=AFFILCOUNTRY(colombia)&count=0',
        method: 'GET',
        headers: {
            'X-ELS-APIKey': 'aaaa82893fd3bffcd09c32b67981081c'
        }
    });

    $.when(totalPromise, colombiaPromise).done(function(totalResp, colombiaResp) {
        // Las respuestas vienen como [data, status, xhr]
        totalResults = parseInt(totalResp[0]['search-results']['opensearch:totalResults'] || 0);
        colombiaResults = parseInt(colombiaResp[0]['search-results']['opensearch:totalResults'] || 0);

        var otros = totalResults - colombiaResults;
        var colombiaPercent = totalResults > 0 ? ((colombiaResults / totalResults) * 100).toFixed(2) : 0;
        var otrosPercent = totalResults > 0 ? ((otros / totalResults) * 100).toFixed(2) : 0;

        var bodyModal = document.getElementById('otra_body_modal');
        bodyModal.innerHTML = `
            <div class="row justify-content-center">
                <div class="col-md-6">
                    <canvas id="paisPieChart"></canvas>
                </div>
            </div>
        `;

        var ctx = document.getElementById('paisPieChart').getContext('2d');
        new Chart(ctx, {
            type: 'pie',
            data: {
            labels: [
                `Colombia (${colombiaResults.toLocaleString()} - ${colombiaPercent}%)`,
                `Rest of the world (${otros.toLocaleString()} - ${otrosPercent}%)`
            ],
            datasets: [{
                data: [colombiaResults, otros],
                backgroundColor: ['#61b2d5','#82B849']
            }]
            },
            options: {
            responsive: true,
            plugins: {
                legend: {
                position: 'bottom'
                },
                title: {
                display: true,
                text: 'Participation by Colombia'
                },
                tooltip: {
                callbacks: {
                    label: function(context) {
                    var value = context.parsed;
                    var percent = totalResults > 0 ? ((value / totalResults) * 100).toFixed(2) : 0;
                    return `${value.toLocaleString()} (${percent}%)`;
                    }
                }
                }
            }
            }
        });
        // otra grafica
        var paisesColors = [
            '#36A2EB', // blue
            '#FF6384', // pink
            '#61b2d5', // teal
            '#FFCE56', // yellow
            '#9966FF', // purple
            '#FF9F40', // orange
            '#8BC34A', // green
            '#E91E63', // magenta
            '#00BCD4', // blue
            '#7DB477'  // green
        ];

    // Insertar un nuevo div.col-6 en la fila
    var barDiv = document.createElement('div');
    barDiv.className = 'col-6';
        barDiv.innerHTML = '<canvas id="paisesBarChart"></canvas>';
        bodyModal.querySelector('.row').appendChild(barDiv);

        var barCtx = document.getElementById('paisesBarChart').getContext('2d');
        new Chart(barCtx, {
            type: 'bar',
            data: {
            labels: paises.map(p => p.charAt(0).toUpperCase() + p.slice(1)),
            datasets: [{
                label: 'Publications by Country',
                data: cant_paises,
                backgroundColor: paisesColors
            }]
            },
            options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                title: {
                display: true,
                text: 'Scientific Production by South American Countries'
                },
                tooltip: {
                callbacks: {
                    label: function(context) {
                    return `${context.label}: ${context.parsed.y.toLocaleString()}`;
                    }
                }
                }
            },
            scales: {
                y: {
                beginAtZero: true,
                title: { display: true, text: 'Count' }
                },
                x: {
                title: { display: true, text: 'South American Countries' }
                }
            }
            }
        });
        var barCanvas = document.getElementById('paisesBarChart');
        barCanvas.height = barCanvas.clientHeight;
        barCanvas.width = barCanvas.clientWidth;
        // Align the bar chart vertically centered in its column
        barDiv.style.display = 'flex';
        barDiv.style.flexDirection = 'column';
        barDiv.style.justifyContent = 'center';
        barDiv.style.alignItems = 'center';
        var gmodal = new bootstrap.Modal(document.getElementById('mgraficas'));
        gmodal.show();
    });
});

// otras graficas
document.getElementById('otrasg').addEventListener('click', function() {
    var otraBodyModal = document.getElementById('otra_body_modal');
    otraBodyModal.innerHTML = `
    <ul class="nav nav-tabs" id="otrasGraficasTabs" role="tablist">
        <li class="nav-item" role="presentation">
            <button class="nav-link active" id="pub-anio-tab" data-bs-toggle="tab" data-bs-target="#pub-anio" type="button" role="tab" aria-controls="pub-anio" aria-selected="true">By year</button>
        </li>
        <li class="nav-item" role="presentation">
            <button class="nav-link" id="pub-universidades-tab" data-bs-toggle="tab" data-bs-target="#pub-universidades" type="button" role="tab" aria-controls="pub-universidades" aria-selected="false">By university</button>
        </li>
        <li class="nav-item" role="presentation">
            <button class="nav-link" id="pub-tipo-doc-tab" data-bs-toggle="tab" data-bs-target="#pub-tipo-doc" type="button" role="tab" aria-controls="pub-tipo-doc" aria-selected="false">By document type</button>
        </li>
        <li class="nav-item" role="presentation">
            <button class="nav-link" id="pub-area-tab" data-bs-toggle="tab" data-bs-target="#pub-area" type="button" role="tab" aria-controls="pub-area" aria-selected="false">By area</button>
        </li>
        <li class="nav-item" role="presentation">
            <button class="nav-link" id="pub-autor-tab" data-bs-toggle="tab" data-bs-target="#pub-autor" type="button" role="tab" aria-controls="pub-autor" aria-selected="false">By author</button>
        </li>
    </ul>
    <div class="tab-content mt-3" id="otrasGraficasTabsContent">
        <div class="tab-pane fade show active" id="pub-anio" role="tabpanel" aria-labelledby="pub-anio-tab">
            <div class="text-center">
                <canvas id="pubAnioBarChart"></canvas>
            </div>
        </div>
        <div class="tab-pane fade" id="pub-universidades" role="tabpanel" aria-labelledby="pub-universidades-tab">
            <div class="text-center mb-3">
                <canvas id="pubUniBarChart"></canvas>
            </div>
            <div class="table-responsive">
                <table class="table table-bordered table-striped" id="pubUniTable">
                    <thead>
                        <tr>
                            <th>University</th>
                            <th>Publications</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${universidades.map((uni, i) => `<tr><td>${uni}</td><td>${pubxUni[i].toLocaleString()}</td></tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
        <div class="tab-pane fade" id="pub-tipo-doc" role="tabpanel" aria-labelledby="pub-tipo-doc-tab">
            <div class="text-center mb-3">
                <canvas id="pubTipoDocBarChart"></canvas>
            </div>
            <div class="table-responsive">
                <table class="table table-bordered table-striped" id="pubTipoDocTable">
                    <thead>
                        <tr>
                            <th>Document Type</th>
                            <th>Publications</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tiposDoc.map((doc, i) => `<tr><td>${doc}</td><td>${canttd[i].toLocaleString()}</td></tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
        <div class="tab-pane fade" id="pub-area" role="tabpanel" aria-labelledby="pub-area-tab">
            <div class="text-center mb-3">
                <canvas id="pubAreaBarChart"></canvas>
            </div>
            <div class="table-responsive">
                <table class="table table-bordered table-striped" id="pubAreaTable">
                    <thead>
                        <tr>
                            <th>Code</th>
                            <th>Area</th>
                            <th>Publications</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${areas.map((area, i) => `<tr><td>${codArea[i]}</td><td>${area}</td><td>${cantarea[i].toLocaleString()}</td></tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
        <div class="tab-pane fade" id="pub-autor" role="tabpanel" aria-labelledby="pub-autor-tab">
            <div class="text-center mb-3">
                <canvas id="pubAutorBarChart"></canvas>
            </div>
            <div class="table-responsive">
                <table class="table table-bordered table-striped" id="pubAutorTable">
                    <thead>
                        <tr>
                            <th>Year</th>
                            <th>Authors</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${year_aut.map((anio, i) => `<tr><td>${anio}</td><td>${cant_aut[i].toLocaleString()}</td></tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
    `;

// Dibuja la gráfica de autores por año (barras + línea conectada)
setTimeout(function() {
    var ctxAutor = document.getElementById('pubAutorBarChart').getContext('2d');
    new Chart(ctxAutor, {
        data: {
            labels: year_aut,
            datasets: [
                {
                    type: 'bar',
                    label: 'Authors by year - Colombia',
                    data: cant_aut,
                    backgroundColor: '#0BAC99'
                },
                {
                    type: 'line',
                    label: 'Trend',
                    data: cant_aut,
                    borderColor: '#e67e22',
                    backgroundColor: 'rgba(230,126,34,0.15)',
                    fill: false,
                    tension: 0.3,
                    pointRadius: 3,
                    pointBackgroundColor: '#e67e22',
                    order: 2
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: true },
                title: {
                    display: true,
                    text: 'Authors by year - Colombia'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `${context.label}: ${context.parsed.y.toLocaleString()}`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: { display: true, text: 'Count' }
                },
                x: {
                    title: { display: true, text: 'Years' }
                }
            }
        }
    });
}, 200);

    // Crear la gráfica de barras para publicaciones por área
    setTimeout(function() {
        var ctxArea = document.getElementById('pubAreaBarChart').getContext('2d');
        new Chart(ctxArea, {
            type: 'bar',
            data: {
                labels: areas,
                datasets: [{
                    label: 'Publications by area',
                    data: cantarea,
                    backgroundColor: '#7DB477'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false },
                    title: {
                        display: true,
                        text: 'Publications by area'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `${areas[context.dataIndex]}: ${context.parsed.y.toLocaleString()}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: { display: true, text: 'Count' }
                    },
                    x: {
                        title: { display: true, text: 'Areas' },
                        ticks: {
                            autoSkip: false,
                            maxRotation: 60,
                            minRotation: 0
                        }
                    }
                }
            }
        });
    }, 200);

    // Crear la gráfica de barras para publicaciones por tipo de documento
    setTimeout(function() {
        var ctxTipoDoc = document.getElementById('pubTipoDocBarChart').getContext('2d');
        new Chart(ctxTipoDoc, {
            type: 'bar',
            data: {
                labels: tiposDoc,
                datasets: [{
                    label: 'Publications by document type in Colombia',
                    data: canttd,
                    backgroundColor: '#68B3D6'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: { display: false },
                    title: {
                        display: true,
                        text: 'Publications by document type in Colombia'
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return `${tiposDoc[context.dataIndex]}: ${context.parsed.y.toLocaleString()}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: { display: true, text: 'Count' }
                    },
                    x: {
                        title: { display: true, text: 'Document type' },
                        ticks: {
                            autoSkip: false,
                            maxRotation: 45,
                            minRotation: 0
                        }
                    }
                }
            }
        });
    }, 200);

    // Crear la gráfica de barras para publicaciones por universidades
    setTimeout(function() {
        var ctxUni = document.getElementById('pubUniBarChart').getContext('2d');
        // Buscar el índice de "U. de Cordoba"
        const cordobaIndex = universidades.findIndex(u => u.toLowerCase().includes('cordoba'));
        // Generar los colores de las barras, verde solo para Córdoba
        const barColors = universidades.map((u, i) => i === cordobaIndex ? 'rgb(173, 22, 22)' : '#61b2d5');
        // Generar los labels, en negrita solo para Córdoba
        const barLabels = universidades.map((u, i) => i === cordobaIndex ? `${u}` : u);

        new Chart(ctxUni, {
            type: 'bar',
            data: {
            labels: barLabels,
            datasets: [{
                label: 'Publications by universities in - Colombia',
                data: pubxUni,
                backgroundColor: barColors
            }]
            },
            options: {
            responsive: true,
            plugins: {
                legend: { display: false },
                title: {
                display: true,
                text: 'Publications by universities (Colombia)'
                },
                tooltip: {
                callbacks: {
                    label: function(context) {
                    return `${universidades[context.dataIndex]}: ${context.parsed.y.toLocaleString()}`;
                    }
                }
                }
            },
            scales: {
                y: {
                beginAtZero: true,
                title: { display: true, text: 'Count' }
                },
                x: {
                title: { display: true, text: 'Universities' },
                ticks: {
                    autoSkip: false,
                    maxRotation: 90,
                    minRotation: 45,
                    callback: function(value, index) {
                    // Render label as HTML if Córdoba, else plain
                    if (index === cordobaIndex) {
                        // Chart.js v3+ does not support HTML in ticks, so use Unicode bold as workaround
                        // Or just add an asterisk or similar
                        return '★ ' + universidades[index];
                    }
                    return universidades[index];
                    }
                }
                }
            }
            }
        });
    }, 200);

    // Crear la gráfica de barras para publicaciones por año
    setTimeout(function() {
        var ctx = document.getElementById('pubAnioBarChart').getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
            labels: anios,
            datasets: [
                {
                type: 'bar',
                label: 'Publications by year',
                data: publicaciones,
                backgroundColor: 'navy'
                },
                {
                type: 'line',
                label: 'Trend',
                data: publicaciones,
                borderColor: 'orange',
                backgroundColor: 'rgba(223, 156, 33, 0.2)',
                fill: false,
                tension: 0.3,
                pointRadius: 3,
                pointBackgroundColor: 'orange',
                order: 2
                }
            ]
            },
            options: {
            responsive: true,
            plugins: {
                legend: { display: true },
                title: {
                display: true,
                text: 'Publications by year - Colombia'
                },
                tooltip: {
                callbacks: {
                    label: function(context) {
                    return `${context.label}: ${context.parsed.y.toLocaleString()}`;
                    }
                }
                }
            },
            scales: {
                y: {
                beginAtZero: true,
                title: { display: true, text: 'Count' }
                },
                x: {
                title: { display: true, text: 'Years' }
                }
            }
            }
        });
    }, 200);
var gmodal = new bootstrap.Modal(document.getElementById('mgraficas'));
    gmodal.show();
});
// 

document.getElementById('ind_col').addEventListener('click', function() {
    var modalBody = document.querySelector('#MIndicadores .modal-body');
    if (modalBody) {
        modalBody.innerHTML = `
            <h4 class="mb-3">Collaboration indicators</h4>
            <table class="table table-bordered text-center align-middle">
            <thead class="table-light">
                <tr>
                <th style="width: 50%;">Co-authorship indicator for authors</th>
                <th style="width: 50%;">Thematic co-authorship indicator</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                <td>
                    <div class="bg-primary bg-opacity-25 p-2">
                    This indicator shows the average number of authors per scientific document.
                    </div>
                    <div class="mt-2">
                    CPA(Colombia) = 0.219
                    </div>
                </td>
                <td>
                    <div class="bg-primary bg-opacity-25 p-2 text-start">
                    This indicator shows collaboration between subject areas and is calculated across different subject categories.
                    <br>
                    This indicator is calculated as the number of publications per topic divided by the total number of Colombian documents.
                    </div>
                </td>
                </tr>
            </tbody>
        </table>
        `;
    }
    var modal = new bootstrap.Modal(document.getElementById('MIndicadores'));
    modal.show();
});

document.getElementById('ind_cuan').addEventListener('click', function() {
    var modalBody = document.querySelector('#MIndicadores .modal-body');
    if (modalBody) {
        modalBody.innerHTML = `
            <h4 class="">Quantitative indicators</h4>
            <small class='text-primary'>Quantitative indicators, computed from 1951 onward</small>
            <table class="table table-bordered text-center align-middle">
            <thead class="table-primary">
            </thead>
            <tbody>
                <tr>
                <td style="width: 50%;">
                    <div class="fw-bold mb-2">Indicator NCIT</div>
                    <div class="bg-primary bg-opacity-25 p-2">
                    This indicator Ncit shows the number of citations received by the aggregate, i.e., the total number of times Colombian documents are cited. (See chart: # of citations per year, blue bars).
                    </div>
                    <div class="mt-2">NCIT(Colombia) = 38683</div>
                    <div class="text-muted small">Source: SCOPUS</div>
                </td>
                <td style="width: 50%;">
                    <div class="fw-bold mb-2">Indicator CPD</div>
                    <div class="bg-primary bg-opacity-25 p-2">
                    This indicator CPD it shows the average number of citations received relative to total Colombian scientific outpu.
                    </div>
                    <div class="mt-2">CPD(Colombia) = 0.716</div>
                    <div class="text-muted small">Source: SCOPUS</div>
                </td>
                </tr>
                <tr class="table-light">
                <td class="fw-bold">Indicador NDOC CIT</td>
                <td class="fw-bold">Indicador %NDOC CIT</td>
                </tr>
            </tbody>
</table>`;
    }
    var modal = new bootstrap.Modal(document.getElementById('MIndicadores'));
    modal.show();
});

document.getElementById('ind_cual').addEventListener('click', function() {
    var modalBody = document.querySelector('#MIndicadores .modal-body');
    if (modalBody) {
        modalBody.innerHTML = `
            <h4 class="">Qualitative indicators</h4>
            <small class='text-primary'>Qualitative indicators related to the quality of scientific production</small>
            <table class="table table-bordered text-center align-middle">
            <thead class="table-primary">
            </thead>
            <tbody>
            <tr>
            <td style="width: 50%;">
            <div class="fw-bold mb-2">Indicator NDOC</div>
            <div class="bg-primary bg-opacity-25 p-2">
            This indicator Ndoc shows the number of documents of any type with at least one Colombian author.
            </div>
            <div class="mt-2">
            Año:
            <select class="form-select d-inline w-auto" id="selectAnio" onchange="
                document.getElementById('datos').innerText = 'NDOC = ' + parseInt(this.value).toLocaleString();
                document.getElementById('porc').innerText = '%NDOC(Colombia) = ' + ((parseInt(this.value)/98958764*100).toFixed(3)) + '%';
            ">
            <option value="54002" selected>2024</option>
            ${anios.map((anio, i) => `<option value="${publicaciones[i]}">${anio}</option>`).join('')}
            </select> <hr>
            <p id='datos' class='mt-2'> </p>
            </div>
            <div class="text-muted small">Source: SCOPUS</div>
            </td>
            <td style="width: 50%;">
            <div class="fw-bold mb-2">Indicator %NDOC</div>
            <div class="bg-primary bg-opacity-25 p-2">
            This indicator %Ndoc shows the share of documents by Colombian authors relative to total global scientific output.
            </div>
            <div class="mt-2" id='porc'> </div>
            <div class="text-muted small">Source: SCOPUS</div>
            </td>
            </tr>
            <tr class="table-light">
            <td class="fw-bold">Indicator NDOCI</td>
            <td class="fw-bold">Indicator TC or TVI</td>
            </tr>
            </tbody>
            </table>
        `;

        // Inicializar valores formateados al abrir el modal
        setTimeout(function() {
            var select = document.getElementById('selectAnio');
            var value = parseInt(select.value);
            document.getElementById('datos').innerText = 'NDOC = ' + value.toLocaleString();
            document.getElementById('porc').innerText = '%NDOC(Colombia) = ' + ((value/98958764*100).toFixed(3)) + '%';
        }, 100);
    }
    var modal = new bootstrap.Modal(document.getElementById('MIndicadores'));
    modal.show();
});
});