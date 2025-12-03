const IPAPI = "https://coruscant.gascosistemas.com/apihelper/";
//const IPAPI = "http://0.0.0.0:80/apihelper/";
$(function () {

    //Grafana
    $('.datepicker').datepicker({
      dateFormat: "yy-mm-dd"  // Cambia el formato aquí según tus preferencias
    });

    $('#btn-search').click(function(){
        $('#btn-search').html('Buscando...').attr('disabled', 'true');
        try {
                var startdate = $('#start_date').val();
                var enddate = $('#end_date').val();

                if ( startdate == '' || enddate == '') {
                    const fecha = new Date();

                    // Obtenemos el año, el mes y el día
                    const anio = fecha.getFullYear();
                    const mes = String(fecha.getMonth() + 1).padStart(2, '0'); // Sumamos 1 al mes porque en JavaScript los meses van de 0 a 11
                    const dia = String(fecha.getDate()).padStart(2, '0');
                    const fechaFormateada = `${anio}-${mes}-${dia}`;

                    startdate = fechaFormateada;
                    enddate = fechaFormateada;
                }

                $.ajax({
                        url: IPAPI + 'get_code_sms/' + startdate + '/' + enddate,
                        type: 'GET',
                        dataType: 'json',
                        success: function(data) {
                            var result = '';
                            data.forEach(function(item) {
                                result += "<b>Celular</b>: " + item.celular + " <b>Código:</b> " + item.codigo + " <b>Fecha:</b> " + item.fecha + "<br>"
                            });

                            if (result == '') {
                                result = 'No se encontraron registros!';
                            }

                            $('#result-smscode').empty().append(result);
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        }
                });

            } catch {
                document.getElementById('result').textContent = 'Problemas al conectarse con la API!'
                $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
            }

    })

    $('#btn-search-mailcode').click(function(){
        $('#btn-search-mailcode').html('Buscando...').attr('disabled', 'true');
        try {
                var startdate = $('#start_date').val();
                var enddate = $('#end_date').val();

                if ( startdate == '' || enddate == '') {
                    const fecha = new Date();

                    // Obtenemos el año, el mes y el día
                    const anio = fecha.getFullYear();
                    const mes = String(fecha.getMonth() + 1).padStart(2, '0'); // Sumamos 1 al mes porque en JavaScript los meses van de 0 a 11
                    const dia = String(fecha.getDate()).padStart(2, '0');
                    const fechaFormateada = `${anio}-${mes}-${dia}`;

                    startdate = fechaFormateada;
                    enddate = fechaFormateada;
                }

                $.ajax({
                        url: IPAPI + 'get_code_mail/' + startdate + '/' + enddate,
                        type: 'GET',
                        dataType: 'json',
                        success: function(data) {
                            var result = '';
                            data.forEach(function(item) {
                                result += "<b>Mail</b>: " + item.mail + " <b>Código:</b> " + item.codigo + " <b>Fecha:</b> " + item.fecha + "<br>"
                            });

                            if (result == '') {
                                result = 'No se encontraron registros!';
                            }

                            $('#result-mailcode').empty().append(result);
                            $('#btn-search-mailcode').html('Buscar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-search-mailcode').html('Buscar').removeAttr('disabled', 'true');
                        }
                });

            } catch {
                document.getElementById('result').textContent = 'Problemas al conectarse con la API!'
                $('#btn-search-mailcode').html('Buscar').removeAttr('disabled', 'true');
            }

    })

    $('#btn-search_coupon').click(function(){
        $('#btn-search_coupon').html('Buscando...').attr('disabled', 'true');
        try {
                var startdate = $('#start_date_coupon').val();
                var enddate = $('#end_date_coupon').val();

                if ( startdate == '' || enddate == '') {
                    const fecha = new Date();

                    // Obtenemos el año, el mes y el día
                    const anio = fecha.getFullYear();
                    const mes = String(fecha.getMonth() + 1).padStart(2, '0'); // Sumamos 1 al mes porque en JavaScript los meses van de 0 a 11
                    const dia = String(fecha.getDate()).padStart(2, '0');
                    const fechaFormateada = `${anio}-${mes}-${dia}`;

                    startdate = fechaFormateada;
                    enddate = fechaFormateada;
                }

                $.ajax({
                        url: IPAPI + 'get_coupon_sms/' + startdate + '/' + enddate,
                        type: 'GET',
                        dataType: 'json',
                        success: function(data) {
                            var result = '';
                            data.forEach(function(item) {
                                result += "<b>Celular</b>: " + item.celular + " <b>Código:</b> " + item.codigo + " <b>Fecha:</b> " + item.fecha + "<br>"
                            });

                            if (result == '') {
                                result = 'No se encontraron registros!';
                            }

                            $('#result-smscode_coupon').empty().append(result);
                            $('#btn-search_coupon').html('Buscar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-search_coupon').html('Buscar').removeAttr('disabled', 'true');
                        }
                });

            } catch {
                document.getElementById('result').textContent = 'Problemas al conectarse con la API!'
                $('#btn-search_coupon').html('Buscar').removeAttr('disabled', 'true');
            }

    })

    //Gascopack
    $('#btn-liberar-gp').click(function(){
        const phone = $('#phone-number').val();
        const rut = $('#id_rut_true').prop('checked');
        $('#btn-liberar-gp').html('Liberando Número...').attr('disabled', 'true');

        if (phone == '') {
            alert('Es necesario ingresar un número de teléfono!');
            $('#phone-number').focus();
        } else {
            try {

                $.ajax({
                        url: IPAPI + 'set_smsphone_gp/' + phone + '/' + rut,
                        type: 'PUT',
                        dataType: 'html',
                        success: function(data) {
                            var result = data;

                            $('#result').empty().append(result);
                            $('#btn-liberar-gp').html('Liberar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-liberar-gp').html('Liberar').removeAttr('disabled', 'true');
                        }
                });

            } catch {
                document.getElementById('result').textContent = 'Problemas al conectarse con la API!'
                $('#btn-liberar-gp').html('Liberar').removeAttr('disabled', 'true');
            }
        }
    });

    //Gasconnect
    $('#btn-liberar-gasconnect').click(function(){
        const data_user = $('#data-user').val();
        const type_data = $('#type_search').val();

        if (data_user == '') {
            alert('Es necesario ingresar un valor de búsqueda!');
            $('#data-user').focus();
        } else {

            if (type_data == 'rut') {
                if (validarRut(data_user) == false) {
                    alert('El rut ingresado no es válido');
                    $('#data-user').focus();
                    return false;
                }
            } else {
                if (validarEmail(data_user) == false) {
                    alert('El mail ingresado no es válido');
                    $('#data-user').focus();
                    return false;
                }
            }

            try {

                $('#btn-liberar-gasconnect').html('Liberando Registro...').attr('disabled', 'true');

                $.ajax({
                        url: IPAPI + 'del_gasconnect_user/' + data_user + '/' + type_data,
                        type: 'DELETE',
                        dataType: 'html',
                        success: function(data) {
                            var result = JSON.parse(data);

                            $('#result').empty().append(result.message);
                            $('#btn-liberar-gasconnect').html('Liberar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-liberar-gasconnect').html('Liberar').removeAttr('disabled', 'true');
                        }
                });

            } catch {
                document.getElementById('result').textContent = 'Problemas al conectarse con la API!'
                $('#btn-liberar-gasconnect').html('Liberar').removeAttr('disabled', 'true');
            }
        }
    });

    //Gascopack
    $('#btn-liberar-serie-gp').click(function(){
        const phone = $('#phone-number-serie').val();
        const rut = $('#id_rut_true').prop('checked');
        $('#btn-liberar-serie-gp').html('Liberando Número...').attr('disabled', 'true');

        if (phone == '') {
            alert('Es necesario ingresar un número de teléfono!');
            $('#phone-number-serie').focus();
        } else {
            try {

                $.ajax({
                        url: IPAPI + 'set_validate_phone_gp/' + phone,
                        type: 'PUT',
                        dataType: 'html',
                        success: function(data) {
                            var result = data;

                            $('#result-serie').empty().append(result);
                            $('#btn-liberar-serie-gp').html('Liberar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-liberar-serie-gp').html('Liberar').removeAttr('disabled', 'true');
                        }
                });

            } catch {
                document.getElementById('result-serie').textContent = 'Problemas al conectarse con la API!'
                $('#btn-liberar-serie-gp').html('Liberar').removeAttr('disabled', 'true');
            }
        }
    });

    //Gascopack
    $('#btn-clean-serie-gp').click(function(){
        const phone = $('#phone-number-clean').val();
        const rut = $('#id_rut_true').prop('checked');
        $('#btn-clean-serie-gp').html('Liberando Número...').attr('disabled', 'true');

        if (phone == '') {
            alert('Es necesario ingresar un número de teléfono!');
            $('#phone-number-clean').focus();
        } else {
            try {

                $.ajax({
                        url: IPAPI + 'clean_sch_security/' + phone,
                        type: 'DELETE',
                        dataType: 'html',
                        success: function(data) {
                            var result = data;

                            $('#result-clean').empty().append(result);
                            $('#btn-clean-serie-gp').html('Liberar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-clean-serie-gp').html('Liberar').removeAttr('disabled', 'true');
                        }
                });

            } catch {
                document.getElementById('result-clean').textContent = 'Problemas al conectarse con la API!'
                $('#btn-clean-serie-gp').html('Liberar').removeAttr('disabled', 'true');
            }
        }
    });

    /**
    Gasco Packs Mostrar datos de prueba
    **/
    $('#show-data-gp').click(function() {
    try {
    $.ajax({
                        url: IPAPI + 'getdatagascopack',
                        type: 'GET',
                        dataType: 'json',
                        success: function(data) {
                            var result = '';
                            data.forEach(function(item) {
                                result += "<tr><td>" + item.nombre + "</td><td>" + item.rut + "</td><td>" + item.num_serie + "</td><td>" + item.fono + "</td><td>" + item.mail + "</td><td>" + item.categoria + "</td><td><span class='edit-data-gp' style='cursor: pointer;' data-id='" + item.id + "'>Editar</span></td><td><span class='delete-data-gp' style='cursor: pointer;' data-id='" + item.id + "'>Eliminar</span></td></tr>"
                            });

                            if (result == '') {
                                result = 'No se encontraron registros!';
                            }

                            $('#data-gpacks tbody').empty().append(result);
                            new DataTable('#data-gpacks');
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        }
                });

    } catch {
        alert('Problemas al conectarse a la API')
    }

    });


    /**
    Gasco Packs Mostrar Capability
    **/
    $('#show-data-cap').click(function() {
    try {
    $.ajax({
                        url: IPAPI + 'getdatacapability',
                        type: 'GET',
                        dataType: 'json',
                        success: function(data) {
                            var result = '';
                            data.forEach(function(item) {
                                result += "<tr><td>" + item.platform_version + "</td><td>" + item.device_name + "</td><td>" + item.so + "</td><td>" + item.app + "</td><td><span class='edit-data-cap' style='cursor: pointer;' data-id='" + item.id + "'>Editar</span></td><td><span class='delete-data-cap' style='cursor: pointer;' data-id='" + item.id + "'>Eliminar</span></td></tr>"
                            });

                            if (result == '') {
                                result = 'No se encontraron registros!';
                            }

                            $('#data-capability tbody').empty().append(result);
                            new DataTable('#data-capability');
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        }
                });

    } catch {
        alert('Problemas al conectarse a la API')
    }

    });

    /**
    Mostrar Configuraciones SDK
    **/
    $('#show-data-aut').click(function() {
    try {
    $.ajax({
                        url: IPAPI + 'getconfigsdk',
                        type: 'GET',
                        dataType: 'json',
                        success: function(data) {
                            var result = '';
                            data.forEach(function(item) {
                                result += "<tr><td>" + item.os + "</td><td>" + item.os_version + "</td><td>" + item.browser_name + "</td><td>" + item.browser_version + "</td><td>" + item.device_name + "</td><td>" + item.project + "</td><td>" + item.status_conf + "</td><td><span class='edit-data-aut' style='cursor: pointer;' data-id='" + item.id + "'>Editar</span></td><td><span class='delete-data-aut' style='cursor: pointer;' data-id='" + item.id + "'>Eliminar</span></td></tr>"
                            });

                            if (result == '') {
                                result = 'No se encontraron registros!';
                            }

                            $('#data-capability tbody').empty().append(result);
                            new DataTable('#data-capability');
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        }
                });

    } catch {
        alert('Problemas al conectarse a la API')
    }

    });

/**
    Gasco Luz Mostrar datos de prueba
    **/
    $('#show-data-gl').click(function() {
    try {
    $.ajax({
                        url: IPAPI + 'getdatagascoluz',
                        type: 'GET',
                        dataType: 'json',
                        success: function(data) {
                            var result = '';
                            data.forEach(function(item) {
                                result += "<tr><td>" + item.nombre + "</td><td>" + item.rut_empresa + "</td><td>" + item.nombre_empresa + "</td><td>" + item.fono + "</td><td>" + item.mail + "</td><td>" + item.categoria + "</td><td><span class='edit-data-gl' style='cursor: pointer;' data-id='" + item.id + "'>Editar</span></td><td><span class='delete-data-gl' style='cursor: pointer;' data-id='" + item.id + "'>Eliminar</span></td></tr>"
                            });

                            if (result == '') {
                                result = 'No se encontraron registros!';
                            }

                            $('#data-gluz tbody').empty().append(result);
                            new DataTable('#data-gluz');
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        }
                });

    } catch {
        alert('Problemas al conectarse a la API')
    }

    });

    /**
    Gasco Packs Mostrar datos de prueba
    **/
    $('#show-globaldata').click(function() {
    try {
    $.ajax({
                        url: IPAPI + 'getglobaldata',
                        type: 'GET',
                        dataType: 'json',
                        success: function(data) {
                            var result = '';
                            data.forEach(function(item) {
                                result += "<tr><td>" + item.rut + "-" + item.dv + "</td><td>" + item.serie + "</td><td>" + item.description + "</td><td>" + item.status_data + "</td></tr>";
                            });

                            if (result == '') {
                                result = 'No se encontraron registros!';
                            }

                            $('#global_data_table tbody').empty().append(result);
                            new DataTable('#global_data_table');
                            $('#show-globaldata').html('Mostrar Datos').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#show-globaldata').html('Mostrar Datos').removeAttr('disabled', 'true');
                        }
                });

    } catch {
        alert('Problemas al conectarse a la API')
    }

    });

    /**
    PAgo en Linea Mostrar SAP clientes Granel
    **/
    $('#show-data-pel').click(function() {
    try {
    $.ajax({
                        url: IPAPI + 'get_client_granel',
                        type: 'GET',
                        dataType: 'json',
                        success: function(data) {
                            var result = '';
                            data.forEach(function(item) {
                                result += "<tr><td>" + item.KUNNR + "</td></tr>"
                            });

                            if (result == '') {
                                result = 'No se encontraron registros!';
                            }

                            $('#data-pel tbody').empty().append(result);
                            new DataTable('#data-pel');
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        }
                });

    } catch {
        alert('Problemas al conectarse a la API')
    }

    });
    /**
    **Insertar Datos GascoPacks
    **/
    $('#send-data-gp').click(function() {

    $(this).html('Insertando...').attr('disabled', 'true');
    const nombre = $('#gp-nombre').val();
    const rut = $('#gp-rut').val();
    const numserie = $('#gp-numserie').val();
    const fono = $('#gp-fono').val();
    const mail = $('#gp-mail').val();
    const categoria = $('#gp-categoria').val();

    var datosEditados = {
                os: os_,
                os_version: os_version_,
                browser: browser_,
                browser_version: browser_version_,
                device: device_,
                project: project_,
                status_conf: status_conf_,
                id: idRegistro
            };


    try {
    $.ajax({
                        url: IPAPI + 'insertdatagascopacks',
                        type: 'POST',
                        dataType: 'html',
                        data:{gp_nombre:nombre, gp_rut:rut, gp_numserie:numserie, gp_fono:fono, gp_mail:mail, gp_categoria:categoria},
                        success: function(data) {
                            $('#gp-nombre').val('');
                            $('#gp-rut').val('');
                            $('#gp-numserie').val('');
                            $('#gp-fono').val('');
                            $('#gp-mail').val('');
                            $('#gp-categoria').val('');

                            $('#result-insert-datagp').html(data);
                            $('#send-data-gp').html('Guardar').removeAttr('disabled', 'false');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#send-data-gp').html('Buscar').removeAttr('disabled', 'false');
                        }
                });

    } catch {
        $(this).html('Guardar').removeAttr('disabled', 'true');
    }

    });

    /**
    **Insertar Capability Mobile
    **/
    $('#send-data-cp').click(function() {

    $(this).html('Insertando...').attr('disabled', 'true');
    const platform_version = $('#platform-version').val();
    const device_name = $('#device-name').val();
    const so = $('#so').val();
    const app = $('#app').val();


    try {
    $.ajax({
                        url: IPAPI + 'insertdatacapability',
                        type: 'POST',
                        dataType: 'html',
                        data:{cp_platform_version:platform_version, cp_device_name:device_name, cp_so:so, cp_app:app},
                        success: function(data) {
                            $('#platform-version').val('');
                            $('#device-name').val('');
                            $('#so').val('');
                            $('#app').val('');

                            $('#result-insert-datacp').html(data);
                            $('#send-data-cp').html('Guardar').removeAttr('disabled', 'false');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#send-data-cp').html('Buscar').removeAttr('disabled', 'false');
                        }
                });

    } catch {
        $(this).html('Guardar').removeAttr('disabled', 'true');
    }

    });

    /**
    **Insertar Configuración SDK BROWSERSTACK
**/
$('#send-data-aut').click(function() {

    $(this).html('Insertando...').attr('disabled', 'true');

    const os = $('#os').val();
    const os_version = $('#os-version').val();  // Corregido el selector
    const browser = $('#browser').val();
    const browser_version = $('#browser-version').val();
    const device_name = $('#device-name').val();
    const project_name = $('#project-name').val();
    const status_conf = $('#status-conf').val();
    const parallels_perplatform = "1";

    var datosInsert = {
        aut_os: os,
        aut_os_version: os_version,
        aut_browser: browser,
        aut_browser_version: browser_version,
        aut_device_name: device_name,
        aut_project_name: project_name,
        aut_status_conf: status_conf,
        aut_parallels_perplatform: parallels_perplatform,
        id: idRegistro  // Asegúrate de que idRegistro esté definido
    };

    try {
        $.ajax({
            url: IPAPI + 'insertconfigsdk',
            type: 'POST',
            dataType: 'json',  // Cambiado a JSON si el servidor retorna JSON
            contentType: 'application/json',  // Asegura que el servidor lo interprete como JSON
            data: JSON.stringify(datosInsert),  // Convertir el objeto a JSON string
            success: function(data) {
                $('#os').val('');
                $('#os-version').val('');
                $('#browser').val('');
                $('#browser-version').val('');
                $('#device-name').val('');
                $('#project-name').val('');
                $('#status-conf').val('');

                $('#result-insert-dataaut').html(data);
                $('#send-data-aut').html('Guardar').removeAttr('disabled');
            },
            error: function(error) {
                console.error('Error:', error);
                $('#send-data-aut').html('Guardar').removeAttr('disabled');
            }
        });
    } catch (error) {  // Capturar error y mostrarlo en consola
        console.error('Error:', error);
        $(this).html('Guardar').removeAttr('disabled');
    }
});

    /**
    **Insertar Datos GascoLuz
    **/
    $('#send-data-gl').click(function() {

    $(this).html('Insertando...').attr('disabled', 'true');
    const nombre = $('#gl-nombre').val();
    const rut = $('#gl-rut').val();
    const nombreemp = $('#gl-nombreemp').val();
    const fono = $('#gl-fono').val();
    const mail = $('#gl-mail').val();
    const categoria = $('#gl-categoria').val();


    try {
    $.ajax({
                        url: IPAPI + 'insertdatagascoluz',
                        type: 'POST',
                        dataType: 'html',
                        data:{gl_nombre:nombre, gl_rut:rut, gl_nombreemp:nombreemp, gl_fono:fono, gl_mail:mail, gl_categoria:categoria},
                        success: function(data) {
                            $('#gl-nombre').val('');
                            $('#gl-rut').val('');
                            $('#gl-numserie').val('');
                            $('#gl-fono').val('');
                            $('#gl-mail').val('');
                            $('#gl-categoria').val('');

                            $('#result-insert-datagp').html(data);
                            $('#send-data-gl').html('Guardar').removeAttr('disabled', 'false');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#send-data-gl').html('Buscar').removeAttr('disabled', 'false');
                        }
                });

    } catch {
        $(this).html('Guardar').removeAttr('disabled', 'true');
    }

    });
    /**
    **Eliminar Registro
    **/
    $(document).on("click", ".delete-data-gp", function() {
    // Tu código para manejar el evento click aquí
            const idgp = $(this).attr('data-id');
            const confirmacion = window.confirm("¿Estás seguro de que deseas borrar este elemento?");
            const element = $(this);

            // Verifica si el usuario hizo clic en Aceptar o Cancelar en el cuadro de confirmación
            if (confirmacion) {
                // El usuario hizo clic en Aceptar, realiza la acción de borrado
                $.ajax({
                        url: IPAPI + 'del_data_gc/' + idgp,
                        type: 'DELETE',
                        dataType: 'html',
                        success: function(data) {
                            var result = data;

                            $('#result-delete-gp').html("<div class=\"alert alert-success\" role=\"alert\">El elemento ha sido borrado.</div>");

                            setTimeout(function() {
                                $('#result-delete-gp').fadeOut('slow');
                            }, 5000);
                            element.closest("tr").remove();
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#result-delete-gp').html("<div class=\"alert alert-danger\" role=\"alert\">Problemas con la eliminación del registro.</div>" + error);
                        }
                });


                // Aquí puedes agregar la lógica para borrar el elemento
            } else {
                // El usuario hizo clic en Cancelar, no realiza ninguna acción
                return false;
            }

    });

    /**
    **Eliminar Registro Capability
    **/
    $(document).on("click", ".delete-data-cap", function() {
    // Tu código para manejar el evento click aquí
            const idcap = $(this).attr('data-id');
            const confirmacion = window.confirm("¿Estás seguro de que deseas borrar este elemento?");
            const element = $(this);

            // Verifica si el usuario hizo clic en Aceptar o Cancelar en el cuadro de confirmación
            if (confirmacion) {
                // El usuario hizo clic en Aceptar, realiza la acción de borrado
                $.ajax({
                        url: IPAPI + 'del_data_cap/' + idcap,
                        type: 'DELETE',
                        dataType: 'html',
                        success: function(data) {
                            var result = data;

                            $('#result-delete-gp').html("<div class=\"alert alert-success\" role=\"alert\">El elemento ha sido borrado.</div>");

                            setTimeout(function() {
                                $('#result-delete-gp').fadeOut('slow');
                            }, 5000);
                            element.closest("tr").remove();
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#result-delete-gp').html("<div class=\"alert alert-danger\" role=\"alert\">Problemas con la eliminación del registro.</div>" + error);
                        }
                });


                // Aquí puedes agregar la lógica para borrar el elemento
            } else {
                // El usuario hizo clic en Cancelar, no realiza ninguna acción
                return false;
            }

    });

    /**
    **Eliminar CONFIGURACIONES SDK
    **/
    $(document).on("click", ".delete-data-aut", function() {
    // Tu código para manejar el evento click aquí
            const idcap = $(this).attr('data-id');
            const confirmacion = window.confirm("¿Estás seguro de que deseas borrar este elemento?");
            const element = $(this);

            // Verifica si el usuario hizo clic en Aceptar o Cancelar en el cuadro de confirmación
            if (confirmacion) {
                // El usuario hizo clic en Aceptar, realiza la acción de borrado
                $.ajax({
                        url: IPAPI + 'del_data_sdk/' + idcap,
                        type: 'DELETE',
                        dataType: 'html',
                        success: function(data) {
                            var result = data;

                            $('#result-delete-aut').html("<div class=\"alert alert-success\" role=\"alert\">El elemento ha sido borrado.</div>");

                            setTimeout(function() {
                                $('#result-delete-aut').fadeOut('slow');
                            }, 5000);
                            element.closest("tr").remove();
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#result-delete-aut').html("<div class=\"alert alert-danger\" role=\"alert\">Problemas con la eliminación del registro.</div>" + error);
                        }
                });


                // Aquí puedes agregar la lógica para borrar el elemento
            } else {
                // El usuario hizo clic en Cancelar, no realiza ninguna acción
                return false;
            }

    });

    $(document).on("click", ".delete-data-gl", function() {
    // Tu código para manejar el evento click aquí
            const idgl = $(this).attr('data-id');
            const confirmacion = window.confirm("¿Estás seguro de que deseas borrar este elemento?");
            const element = $(this);

            // Verifica si el usuario hizo clic en Aceptar o Cancelar en el cuadro de confirmación
            if (confirmacion) {
                // El usuario hizo clic en Aceptar, realiza la acción de borrado
                $.ajax({
                        url: IPAPI + 'del_data_gl/' + idgl,
                        type: 'DELETE',
                        dataType: 'html',
                        success: function(data) {
                            var result = data;

                            $('#result-delete-gl').html("<div class=\"alert alert-success\" role=\"alert\">El elemento ha sido borrado.</div>");

                            setTimeout(function() {
                                $('#result-delete-gl').fadeOut('slow');
                            }, 5000);
                            element.closest("tr").remove();
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#result-delete-gl').html("<div class=\"alert alert-danger\" role=\"alert\">Problemas con la eliminación del registro.</div>" + error);
                        }
                });


                // Aquí puedes agregar la lógica para borrar el elemento
            } else {
                // El usuario hizo clic en Cancelar, no realiza ninguna acción
                return false;
            }

    });

    //Gascontigo
    $('#btn-liberar').click(function(){
        const phone = $('#phone-number').val();
        $('#btn-liberar').html('Liberando Número...').attr('disabled', 'true');

        if (phone == '') {
            alert('Es necesario ingresar un número de teléfono!');
            $('#phone-number').focus();
        } else {
            try {

                $.ajax({
                        url: IPAPI + 'del_smsphone_gc/' + phone,
                        type: 'DELETE',
                        dataType: 'html',
                        success: function(data) {
                            var result = data;

                            $('#result').empty().append(result);
                            $('#btn-liberar').html('Liberar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-liberar').html('Liberar').removeAttr('disabled', 'true');
                        }
                });

            } catch {
                document.getElementById('result').textContent = 'Problemas al conectarse con la API!'
                $('#btn-liberar').html('Liberar').removeAttr('disabled', 'true');
            }
        }
    });

    //Jira
    $('#btn-search-issue').click(function() {
        const idissue = $('#id-issue').val();

        if (idissue.trim() == '') {
            alert('Es necesario ingresar un ID de Issue');
            $('#id-issue').focus();
            return false;
        } else {
                $.ajax({
                                url: IPAPI + 'get_bugs_jira/' + idissue,
                                type: 'GET',
                                dataType: 'json',
                                success: function(data) {

                                    var result = '';

                                    data.forEach(function(item) {
                                        checkbox = "";
                                        if (item.db_exists == "NO") {
                                            data_check = item.id + "|" + item.issue + "|" + item.autor + "|" + item.severidad + "|" + item.categoria + "|" + item.project + "|" + item.created.replace('T', ' ') + "|" + item.body
                                            checkbox = "<input type=\"checkbox\" name=\"save-issue\" value=\"" + data_check + "\">"
                                        }

                                        result += "<tr><td>" + item.id + "</td><td>" + item.issue + "</td><td>" + item.autor + "</td><td>" + item.severidad + "</td><td>" + item.categoria + "</td><td>" + item.body + "</td><td>" + item.project + "</td><td>" + item.created + "</td><td>" + checkbox + "</td></tr>"
                                    });

                                    if (result == '') {
                                        result = 'No se encontraron registros!';
                                    }

                                    $('#data-issues-jira tbody').empty().append(result);
                                    new DataTable('#data-issues-jira');
                                    //$('#btn-search-issue').html('Buscar').removeAttr('disabled', 'true');
                                },
                                error: function(error) {
                                    console.error('Error:', error);
                                    $('#btn-search-issue').html('Buscar').removeAttr('disabled', 'true');
                                }
                        });
        }


    })

    $('#btn-save-issue').click(function() {
        let seleccionados = [];

        $("input[name='save-issue']:checked").each(function () {
              seleccionados.push($(this).val());
            });

            if (seleccionados.length == 0) {
                alert("Es necesario seleccionar un issue!")
                return false;
            } else {

                try {
                        $.ajax({
                                            url: IPAPI + 'insertdatajira',
                                            type: 'POST',
                                            data:JSON.stringify({seleccionados: seleccionados}),
                                            contentType: 'application/json',
                                            success: function(data) {
                                                $('#result-jirabugs').html("<div class=\"alert alert-success\" role=\"alert\">" + data + "</div>");
                                                setTimeout(function() {
                                                    $('#result-jirabugs').fadeOut('slow');
                                                }, 5000);
                                                $('#btn-search-issue').click();
                                            },
                                            error: function(error) {
                                                console.error('Error:', error);
                                                $('#send-data-gp').html('Buscar').removeAttr('disabled', 'false');
                                            }
                                    });

               } catch {
                            $(this).html('Guardar').removeAttr('disabled', 'true');
               }
            }

    })


$('#btn-save-cp').click(function() {
        let seleccionados = [];
        var selectElements = $('select[name="save-cp"]');
        selectElements.each(function() {
              seleccionados.push($(this).val());
            });

            if (seleccionados.length == 0) {
                alert("Es necesario seleccionar un caso de prueba!")
                return false;
            } else {

                try {
                        $.ajax({
                                            url: IPAPI + 'setdatacp',
                                            type: 'POST',
                                            data:JSON.stringify({seleccionados: seleccionados}),
                                            dataType: 'html',
                                            success: function(data) {
                                                $('#result-edit-cp').html("<div class=\"alert alert-success\" role=\"alert\">" + data + "</div>");
                                                setTimeout(function() {
                                                    $('#result-edit-cp').fadeOut('slow');
                                                }, 5000);
                                                $('#show-data-cp').click();
                                            },
                                            error: function(error) {

                                                $('#send-data-cp').html('Buscar').removeAttr('disabled', 'false');
                                            }
                                    });

               } catch {
                            $(this).html('Guardar').removeAttr('disabled', 'true');
               }
            }

    })
    /**
    Jira Mostrar casos de prueba
    **/
    $('#show-data-cp').click(function() {
    var project = $('#project_cp').val();
    var checkbox = document.getElementById("regresion");
    regresion = (checkbox.checked)?'SI':'NO';

    try {

    $.ajax({
                        url: IPAPI + 'getdatacasosprueba/' + regresion + '/' + project,
                        type: 'GET',
                        dataType: 'json',
                        success: function(data) {
                            var result = '';
                            data.forEach(function(item) {
                                var regresion = (item.regresion == 'None')?'-':item.regresion;
                                var criticidad = (item.criticidad == 'None')?'-':item.criticidad;
                                var created = (item.created == 'None')?'-':item.created;
                                var modified = (item.modified == 'None')?'-':item.modified;
                                var automatizado = (item.automatizado == 'None')?'-':item.automatizado;
                                var selected = (automatizado == 'SI')?'selected':'';
                                var option_a = '<option value="' + item.id + '|NO">NO</option><option value="' + item.id + '|SI" '  + selected + '>SI</option>';

                                result += "<tr><td>" + item.proyecto + "</td><td>" + item.modulo + "</td><td>" + item.num_caso + "</td><td>" + regresion + "</td><td>" + criticidad + "</td><td><select name='save-cp'>" + option_a + "</select></td><td>" + created + "</td><td>" + modified + "</td><td></td></tr>"
                            });

                            if (result == '') {
                                result = 'No se encontraron registros!';
                            }

                            // Verificar si existe una instancia de DataTable y destruirla
                            if ($.fn.DataTable.isDataTable('#data-cp')) {
                                $('#data-cp').DataTable().destroy();
                            }

                            // Limpiar el contenido del tbody y añadir los nuevos datos
                            $('#data-cp tbody').empty().append(result);

                            // Crear una nueva instancia de DataTable
                            new DataTable('#data-cp');

                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        }
                });

    } catch {
        alert('Problemas al conectarse a la API')
    }

    });

    /**
    Jira Mostrar HU
    **/
    $('#show-data-hu').click(function() {

    var project = $('#project_hu').val();
    var start_date = $('#start_date_hu').val();
    var end_date = $('#end_date_hu').val();

    if (start_date == '') {
        alert('Es necesario seleccionar una fecha!');
        $('#start_date_hu').focus();
        return false;
    }

    if (end_date == '') {
        alert('Es necesario seleccionar una fecha!');
        $('#end_date_hu').focus();
        return false;
    }

    try {

    $.ajax({
                        url: IPAPI + 'getdatahu/' + project + '/' + start_date + '/' + end_date,
                        type: 'GET',
                        dataType: 'json',
                        success: function(data) {
                            var result = '';
                            data.forEach(function(item) {
                                result += "<tr><td>" + item.id_hu + "</td><td>" + item.project + "</td><td>" + item.date_control + "</td></tr>"
                            });

                            if (result == '') {
                                result = 'No se encontraron registros!';
                            }

                            $('#data-hu tbody').empty().append(result);
                            new DataTable('#data-hu');
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        }
                });

    } catch {
        alert('Problemas al conectarse a la API')
    }

    });

/**
    Jira Mostrar CA
    **/
    $('#show-data-ca').click(function() {

    var ca = $('#ca').val();
    var start_date = $('#start_date_ca').val();
    var end_date = $('#end_date_ca').val();

    if (start_date == '') {
        start_date = '0';
    }

    if (end_date == '') {
       end_date = '0'
    }

    if (ca == '') {
        alert('Es necesario ingresar la HU!');
        $('#ca').focus();
        return false;
    }

    try {

    $.ajax({
                        url: IPAPI + 'getdataca/' + ca + '/' + start_date + '/' + end_date,
                        type: 'GET',
                        dataType: 'json',
                        success: function(data) {
                            var result = '';
                            data.forEach(function(item) {
                                var id_hu = escapeHtml(item.id_hu);
                                var id_criterio = escapeHtml("C" + item.id_criterio);
                                var criterios_aceptacion = escapeHtml(item.criterios_aceptacion);
                                var created = escapeHtml(item.created);

                                result += "<tr><td>" + id_hu + "</td><td>" + id_criterio + "</td><td>" + criterios_aceptacion + "</td><td>" + created + "</td></tr>";
                            });

                            if (result == '') {
                                result = 'No se encontraron registros!';
                            }

                            $('#data-ca tbody').empty().append(result);
                            new DataTable('#data-ca');
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'true');
                        }
                });

    } catch {
        alert('Problemas al conectarse a la API')
    }

    });

        //GAscopAcks
        $('body').on('click', '.edit-data-gp', function() {
            // Obtener los datos de la fila
            var nombre = $(this).closest('tr').find('td:eq(0)').text();
            var rut = $(this).closest('tr').find('td:eq(1)').text();
            var numSerie = $(this).closest('tr').find('td:eq(2)').text();
            var fono = $(this).closest('tr').find('td:eq(3)').text();
            var mail = $(this).closest('tr').find('td:eq(4)').text();
            var categoria = $(this).closest('tr').find('td:eq(5)').text();
            var idRegistro = $(this).data('id');

            // Llenar campos de la modal con los datos de la fila
            $('#editModal #nombre').val(nombre);
            $('#editModal #rut').val(rut);
            $('#editModal #numSerie').val(numSerie);
            $('#editModal #fono').val(fono);
            $('#editModal #mail').val(mail);
            $('#editModal #categoria').val(categoria);
            $('#editModal #idRegistro').val(idRegistro);

            // Mostrar la modal
            $('#editModal').modal('show');
        });

        //Capability Mobile
        $('body').on('click', '.edit-data-cap', function() {
            // Obtener los datos de la fila
            var platform_version = $(this).closest('tr').find('td:eq(0)').text();
            var device_name = $(this).closest('tr').find('td:eq(1)').text();
            var so = $(this).closest('tr').find('td:eq(2)').text();
            var app = $(this).closest('tr').find('td:eq(3)').text();
            var idRegistro = $(this).data('id');

            // Llenar campos de la modal con los datos de la fila
            $('#editModal #platform_version_edit').val(platform_version);
            $('#editModal #device_name_edit').val(device_name);
            $('#editModal #so_edit').val(so);
            $('#editModal #app_edit').val(app);
            $('#editModal #idRegistro').val(idRegistro);

            // Mostrar la modal
            $('#editModal').modal('show');
        });

        $('body').on('click', '.edit-data-aut', function() {
            // Obtener los datos de la fila
            var os = $(this).closest('tr').find('td:eq(0)').text();
            var os_version = $(this).closest('tr').find('td:eq(1)').text();
            var browser = $(this).closest('tr').find('td:eq(2)').text();
            var browser_version = $(this).closest('tr').find('td:eq(3)').text();
            var device = $(this).closest('tr').find('td:eq(4)').text();
            var project = $(this).closest('tr').find('td:eq(5)').text();
            var status_conf = $(this).closest('tr').find('td:eq(6)').text();
            var idRegistro = $(this).data('id');

            // Llenar campos de la modal con los datos de la fila
            $('#editModal #os_edit').val(os);
            $('#editModal #os_version_edit').val(os_version);
            $('#editModal #browser_edit').val(browser);
            $('#editModal #browser_version_edit').val(browser_version);
            $('#editModal #device_edit').val(device);
            $('#editModal #project_edit').val(project);
            $('#editModal #status_conf_edit').val(status_conf);
            $('#editModal #idRegistro').val(idRegistro);

            // Mostrar la modal
            $('#editModal').modal('show');
        });

        $('body').on('click', '.edit-data-gl', function() {
            // Obtener los datos de la fila
            var nombre = $(this).closest('tr').find('td:eq(0)').text();
            var rut = $(this).closest('tr').find('td:eq(1)').text();
            var nombreEmpresa = $(this).closest('tr').find('td:eq(2)').text();
            var fono = $(this).closest('tr').find('td:eq(3)').text();
            var mail = $(this).closest('tr').find('td:eq(4)').text();
            var categoria = $(this).closest('tr').find('td:eq(5)').text();
            var idRegistro = $(this).data('id');

            // Llenar campos de la modal con los datos de la fila
            $('#editModal #nombre').val(nombre);
            $('#editModal #rut').val(rut);
            $('#editModal #nombreEmpresa').val(nombreEmpresa);
            $('#editModal #fono').val(fono);
            $('#editModal #mail').val(mail);
            $('#editModal #categoria').val(categoria);
            $('#editModal #idRegistro').val(idRegistro);

            // Mostrar la modal
            $('#editModal').modal('show');
        });

        $('#saveChangesBtn').on('click', function() {
            // Obtener los datos de los campos de edición
            var nombreEditado = $('#editModal #nombre').val();
            var rutEditado = $('#editModal #rut').val();
            var numSerieEditado = $('#editModal #numSerie').val();
            var fonoEditado = $('#editModal #fono').val();
            var mailEditado = $('#editModal #mail').val();
            var categoriaEditada = $('#editModal #categoria').val();
            var idRegistro = $('#idRegistro').val();

            // Crear un objeto con los datos editados
            var datosEditados = {
                nombre: nombreEditado,
                rut: rutEditado,
                numSerie: numSerieEditado,
                fono: fonoEditado,
                mail: mailEditado,
                id: idRegistro
            };

            // Enviar los datos por AJAX a la API
            $.ajax({
                    url: IPAPI + 'setdatagp',
                    type: 'POST',
                    data: datosEditados,
                    dataType: 'html',
                    success: function(data) {
                        $('#result-edit-gp').html("<div class=\"alert alert-success\" role=\"alert\">" + data + "</div>");
                        setTimeout(function() {
                            $('#result-edit-gp').fadeOut('slow');
                        }, 5000);
                        $('#show-data-gp').click();
                    },
                    error: function(error) {
                        console.error('Error:', error);
                        $('#send-data-cp').html('Buscar').removeAttr('disabled', 'false');
                    }
            });

            // Cerrar la modal después de enviar los datos
            $('#editModal').modal('hide');
        });

        $('#saveChangesBtnCap').on('click', function() {
            // Obtener los datos de los campos de edición
            var platform_version_ = $('#editModal #platform_version_edit').val();
            var device_name_ = $('#editModal #device_name_edit').val();
            var so_ = $('#editModal #so_edit').val();
            var app_ = $('#editModal #app_edit').val();
            var idRegistro = $('#idRegistro').val();

            // Crear un objeto con los datos editados
            var datosEditados = {
                platform_version: platform_version_,
                device_name: device_name_,
                so: so_,
                app: app_,
                id: idRegistro
            };

            // Enviar los datos por AJAX a la API
            $.ajax({
                    url: IPAPI + 'setdatacap',
                    type: 'POST',
                    data: datosEditados,
                    dataType: 'html',
                    success: function(data) {
                        $('#result-edit-gp').html("<div class=\"alert alert-success\" role=\"alert\">" + data + "</div>");
                        setTimeout(function() {
                            $('#result-edit-gp').fadeOut('slow');
                        }, 5000);
                        $('#show-data-gp').click();
                    },
                    error: function(error) {
                        console.error('Error:', error);
                        $('#send-data-cp').html('Buscar').removeAttr('disabled', 'false');
                    }
            });

            // Cerrar la modal después de enviar los datos
            $('#editModal').modal('hide');
        });

        $('#saveChangesBtnConfSdk').on('click', function() {
            // Obtener los datos de los campos de edición
            var os_ = $('#editModal #os_edit').val();
            var os_version_ = $('#editModal #os_version_edit').val();
            var browser_ = $('#editModal #browser_edit').val();
            var browser_version_ = $('#editModal #browser_version_edit').val();
            var device_ = $('#editModal #device_edit').val();
            var project_ = $('#editModal #project_edit').val();
            var status_conf_ = $('#editModal #status_conf_edit').val();
            var idRegistro = $('#idRegistro').val();

            // Crear un objeto con los datos editados
            var datosEditados = {
                os: os_,
                os_version: os_version_,
                browser: browser_,
                browser_version: browser_version_,
                device: device_,
                project: project_,
                status_conf: status_conf_,
                id: idRegistro
            };

            // Enviar los datos por AJAX a la API
            $.ajax({
                    url: IPAPI + 'setdatasdk',
                    type: 'POST',
                    dataType: 'json',
                    contentType: 'application/json',  // Asegura que el servidor lo interprete como JSON
                    data: JSON.stringify(datosEditados),
                    success: function(data) {
                        $('#result-edit-gp').html("<div class=\"alert alert-success\" role=\"alert\">" + data + "</div>");
                        setTimeout(function() {
                            $('#result-edit-gp').fadeOut('slow');
                        }, 5000);
                        $('#show-data-gp').click();
                    },
                    error: function(error) {
                        console.error('Error:', error);
                        $('#send-data-cp').html('Buscar').removeAttr('disabled', 'false');
                    }
            });

            // Cerrar la modal después de enviar los datos
            $('#editModal').modal('hide');
        });

        $('#saveChangesBtnGl').on('click', function() {
            // Obtener los datos de los campos de edición
            var nombreEditado = $('#editModal #nombre').val();
            var rutEditado = $('#editModal #rut').val();
            var nombreEmpresaEditado = $('#editModal #nombreEmpresa').val();
            var fonoEditado = $('#editModal #fono').val();
            var mailEditado = $('#editModal #mail').val();
            var categoriaEditada = $('#editModal #categoria').val();
            var idRegistro = $('#idRegistro').val();

            // Crear un objeto con los datos editados
            var datosEditados = {
                nombre: nombreEditado,
                rut: rutEditado,
                nombreEmpresa: nombreEmpresaEditado,
                fono: fonoEditado,
                mail: mailEditado,
                id: idRegistro
            };

            // Enviar los datos por AJAX a la API
            $.ajax({
                    url: IPAPI + 'setdatagl',
                    type: 'POST',
                    data: datosEditados,
                    dataType: 'html',
                    success: function(data) {
                        $('#result-delete-gl').html("<div class=\"alert alert-success\" role=\"alert\">" + data + "</div>");
                        setTimeout(function() {
                            $('#result-delete-gl').fadeOut('slow');
                        }, 5000);
                        $('#show-data-gl').click();
                    },
                    error: function(error) {
                        console.error('Error:', error);
                        $('#send-data-cp').html('Buscar').removeAttr('disabled', 'false');
                    }
            });

            // Cerrar la modal después de enviar los datos
            $('#editModal').modal('hide');
        });

})

function validarRut(rut) {
    // Elimina los puntos y guiones, y convierte todo a minúsculas
    rut = rut.replace(/\./g, '').replace(/-/g, '').toLowerCase();

    // Verifica que todos los caracteres menos el último (el dígito verificador) sean dígitos
    if (!/^\d+k?$/.test(rut)) {
        return false;
    }

    // Separa el último carácter (dígito verificador) del resto del RUT
    let dv = rut.slice(-1);
    let rutNumerico = rut.slice(0, -1);

    // Inicializa las variables para el cálculo del dígito verificador
    let suma = 0;
    let multiplicador = 2;

    // Itera sobre los dígitos del RUT en orden inverso
    for (let i = rutNumerico.length - 1; i >= 0; i--) {
        suma += parseInt(rutNumerico.charAt(i)) * multiplicador;
        multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
    }

    // Calcula el dígito verificador esperado
    let residuo = suma % 11;
    let expectedDv = residuo === 1 ? 'k' : residuo === 0 ? '0' : (11 - residuo).toString();

    // Compara el dígito verificador calculado con el proporcionado
    return dv === expectedDv;
}

function validarEmail(email) {
    // Expresión regular para validar correo electrónico
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email.toLowerCase());
}

// Función para escapar caracteres especiales en HTML
function escapeHtml(text) {
    return text.replace(/&/g, "&amp;")
               .replace(/</g, "&lt;")
               .replace(/>/g, "&gt;")
               .replace(/"/g, "&quot;")
               .replace(/'/g, "&#039;");
}

// Función para obtener datos de la API y llenar todos los selects con la clase 'project-list'
async function fillSelectWithApiData(url) {
  try {
    // Hacemos la solicitud a la API
    const response = await fetch(IPAPI + url);

    // Verificamos si la respuesta es correcta
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }

    // Convertimos la respuesta en JSON
    const data = await response.json();

    // Obtenemos todos los elementos <select> con la clase 'project-list'
    const selectElements = document.querySelectorAll('.project-list');

    // Verificamos que haya al menos un select con la clase 'project-list'
    if (selectElements.length === 0) {
      throw new Error("No se encontraron elementos con la clase 'project-list'");
    }

    // Iteramos sobre cada elemento select y lo llenamos con los datos de la API
    selectElements.forEach(selectElement => {
      // Limpiamos las opciones actuales del select
      selectElement.innerHTML = '';

      // Llenamos el select solo con los valores de 'project_name' del JSON
      data.forEach(option => {
        // Creamos un nuevo elemento <option>
        const newOption = document.createElement('option');

        // Asignamos el 'project_name' como valor y texto de la opción
        newOption.value = option.project_name;
        newOption.textContent = option.project_name;

        // Añadimos la nueva opción al select
        selectElement.appendChild(newOption);
      });
    });
  } catch (error) {
    console.error('Error al llenar los selects:', error);
  }
}