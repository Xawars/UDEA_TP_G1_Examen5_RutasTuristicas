app.controller("RutaControlador", function ($scope, $timeout, CiudadServicio, TipoServicio, RutaServicio, ParadaServicio) {
    $scope.ciudades = [];
    $scope.ciudadSeleccionada = null;

    $scope.tipos = [];
    $scope.rutas = [];
    $scope.rutaSeleccionada = null;
    $scope.formRuta = {};

    $scope.paradas = [];
    $scope.formParada = {};

    $scope.mensaje = null;
    var temporizador = null;

    $scope.mostrarMensaje = (tipo, texto) => {
        $scope.mensaje = { tipo: tipo, texto: texto };
        if (temporizador) {
            $timeout.cancel(temporizador);
        }
        temporizador = $timeout(() => { $scope.mensaje = null; }, 5000);
    };

    $scope.cerrarMensaje = () => {
        $scope.mensaje = null;
    };

    // Un status -1 (o 0) significa que la petición nunca llegó a la API:
    // está apagada, en otro puerto o bloqueada. No es un error de datos.
    var sinConexion = (error) => {
        return error && (error.status === -1 || error.status === 0);
    };

    var avisarError = (error, textoDatos) => {
        if (sinConexion(error)) {
            $scope.mostrarMensaje("danger", "No hay conexión con la API. Revisa que esté encendida en http://localhost:8080.");
        } else {
            $scope.mostrarMensaje("danger", textoDatos);
        }
    };

    $scope.inicializar = () => {
        CiudadServicio.listar().then(data => {
            $scope.ciudades = data.map(ciudadJson => new Ciudad(ciudadJson));
        }).catch(error => {
            avisarError(error, "No se pudieron cargar las ciudades.");
        });
        TipoServicio.listar().then(data => {
            $scope.tipos = data.map(tipoJson => new Tipo(tipoJson));
        }).catch(error => {
            avisarError(error, "No se pudieron cargar los tipos de ruta.");
        });
    };

    $scope.seleccionarCiudad = (ciudad) => {
        $scope.ciudadSeleccionada = ciudad;
        $scope.rutaSeleccionada = null;
        $scope.formRuta = {};
        $scope.rutas = [];
        $scope.paradas = [];
        $scope.formParada = {};
        $scope.cargarRutas();
    };

    $scope.cargarRutas = () => {
        RutaServicio.listarPorCiudad($scope.ciudadSeleccionada.id).then(data => {
            $scope.rutas = data.map(rutaJson => new Ruta(rutaJson));
            if ($scope.rutaSeleccionada) {
                var vigente = $scope.rutas.find(ruta => ruta.id === $scope.rutaSeleccionada.id);
                $scope.rutaSeleccionada = vigente ? vigente : null;
                if (!vigente) {
                    $scope.paradas = [];
                    $scope.formParada = {};
                }
            }
        }).catch(error => {
            avisarError(error, "No se pudieron cargar las rutas de la ciudad.");
        });
    };

    $scope.seleccionarRuta = (ruta) => {
        $scope.rutaSeleccionada = ruta;
        $scope.formParada = {};
        $scope.paradas = [];
        $scope.cargarParadas();
    };

    $scope.editarRuta = (ruta) => {
        $scope.formRuta = angular.copy(ruta);
    };

    $scope.limpiarRuta = () => {
        $scope.formRuta = {};
    };

    $scope.guardarRuta = () => {
        var rutaGuardar = new Ruta($scope.formRuta);
        rutaGuardar.ciudad = $scope.ciudadSeleccionada;
        var esCambio = $scope.formRuta.id ? true : false;

        var pedido = esCambio
            ? RutaServicio.modificar(rutaGuardar)
            : RutaServicio.agregar(rutaGuardar);

        pedido.then(respuesta => {
            if (!respuesta) {
                $scope.mostrarMensaje("danger", "No se pudo guardar la ruta. Ya no existe en la base.");
                $scope.cargarRutas();
                return;
            }
            $scope.mostrarMensaje("success", esCambio ? "Ruta modificada." : "Ruta agregada.");
            $scope.formRuta = {};
            $scope.cargarRutas();
        }).catch(error => {
            avisarError(error, "No se pudo guardar la ruta. Revisa que el nombre no esté repetido en esta ciudad.");
        });
    };

    $scope.eliminarRuta = (ruta) => {
        if (confirm("¿Desea eliminar esta ruta?")) {
            RutaServicio.eliminar(ruta.id).then(respuesta => {
                if (respuesta) {
                    if ($scope.rutaSeleccionada && $scope.rutaSeleccionada.id === ruta.id) {
                        $scope.rutaSeleccionada = null;
                        $scope.paradas = [];
                        $scope.formParada = {};
                    }
                    if ($scope.formRuta.id === ruta.id) {
                        $scope.formRuta = {};
                    }
                    $scope.mostrarMensaje("success", "Ruta eliminada.");
                    $scope.cargarRutas();
                } else {
                    $scope.mostrarMensaje("danger", "No se pudo eliminar la ruta. Si tiene paradas, elimínalas primero.");
                }
            }).catch(error => {
                avisarError(error, "No se pudo eliminar la ruta.");
            });
        }
    };

    $scope.cargarParadas = () => {
        var idRuta = $scope.rutaSeleccionada.id;
        ParadaServicio.listarPorRuta(idRuta).then(data => {
            // Si el usuario cambió de ruta mientras llegaba la respuesta, se descarta.
            if (!$scope.rutaSeleccionada || $scope.rutaSeleccionada.id !== idRuta) {
                return;
            }
            $scope.paradas = data.map(paradaJson => new Parada(paradaJson));
        }).catch(error => {
            avisarError(error, "No se pudieron cargar las paradas de la ruta.");
        });
    };

    $scope.editarParada = (parada) => {
        $scope.formParada = angular.copy(parada);
    };

    $scope.limpiarParada = () => {
        $scope.formParada = {};
    };

    $scope.guardarParada = () => {
        var paradaGuardar = new Parada($scope.formParada);
        paradaGuardar.ruta = $scope.rutaSeleccionada;
        var esCambio = $scope.formParada.id ? true : false;

        var pedido = esCambio
            ? ParadaServicio.modificar(paradaGuardar)
            : ParadaServicio.agregar(paradaGuardar);

        pedido.then(respuesta => {
            if (!respuesta) {
                $scope.mostrarMensaje("danger", "No se pudo guardar la parada. Ya no existe en la base.");
                $scope.cargarParadas();
                return;
            }
            $scope.mostrarMensaje("success", esCambio ? "Parada modificada." : "Parada agregada.");
            $scope.formParada = {};
            $scope.cargarParadas();
        }).catch(error => {
            avisarError(error, "No se pudo guardar la parada. Revisa que el nombre no esté repetido en esta ruta.");
        });
    };

    $scope.eliminarParada = (parada) => {
        if (confirm("¿Desea eliminar esta parada?")) {
            ParadaServicio.eliminar(parada.id).then(respuesta => {
                if (respuesta) {
                    if ($scope.formParada.id === parada.id) {
                        $scope.formParada = {};
                    }
                    $scope.mostrarMensaje("success", "Parada eliminada.");
                    $scope.cargarParadas();
                } else {
                    $scope.mostrarMensaje("danger", "No se pudo eliminar la parada.");
                }
            }).catch(error => {
                avisarError(error, "No se pudo eliminar la parada.");
            });
        }
    };

    $scope.inicializar();
});
