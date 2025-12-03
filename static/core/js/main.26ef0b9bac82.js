const IPAPI = "https://coruscant.gascosistemas.com/apihelper/";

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
                                result += "<b>Celular</b>: " + item.celular + " <b>Código:</b> " + item.código + " <b>Fecha:</b> " + item.fecha + "<br>"
                            });

                            if (result == '') {
                                result = 'No se encontraron registros!';
                            }

                            $('#result').empty().append(result);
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
                        type: 'GET',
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
                                result += "<tr><td>" + item.nombre + "</td><td>" + item.rut + "</td><td>" + item.num_serie + "</td><td>" + item.fono + "</td><td>" + item.mail + "</td></tr>"
                            });

                            if (result == '') {
                                result = 'No se encontraron registros!';
                            }

                            $('#data-gpacks tbody').empty().append(result);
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
    const nombre = $('#gp-nombre').value();
    const rut = $('#gp-rut').value();
    const numserie = $('#gp-numserie').value();
    const fono = $('#gp-fono').value();
    const mail = $('#gp-mail').value();
    const categoria = $('#gp-categoria').value();


    try {
    $.ajax({
                        url: IPAPI + 'insertdatagascopacks',
                        type: 'POST',
                        dataType: 'json',
                        data:{gp_nombre:nombre, gp_rut:rut, gp_numserie:numserie, gp_fono:fono, gp_mail:mail, gp_categoria:categoria},
                        success: function(data) {
                            $('#gp-nombre').value('');
                            $('#gp-rut').value('');
                            $('#gp-numserie').value('');
                            $('#gp-fono').value('');
                            $('#gp-mail').value('');
                            $('#gp-categoria').value('');

                            $('#result-insert-datagp').html('Insertado correctamente!');
                            $(this).html('Guardar').removeAttr('disabled', 'false');
                        },
                        error: function(error) {
                            console.error('Error:', error);
                            $('#btn-search').html('Buscar').removeAttr('disabled', 'false');
                        }
                });

    } catch {
        $(this).html('Guardar').removeAttr('disabled', 'true');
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
                        type: 'GET',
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
})


