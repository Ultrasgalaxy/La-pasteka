<?php


if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Obtenemos los extras seleccionados
    $extras = isset($_POST['extras']) ? $_POST['extras'] : [];


    if (count($extras) > 0) {

        $listaExtras = implode(", ", $extras);


        echo "<script>
                alert('Extras seleccionados: $listaExtras');
                window.location.href='entregadpedido.html';
              </script>";
    } else {
        echo "<script>
                alert('No seleccionaste ningún extra. Por favor elige al menos uno.');
                window.history.back();
              </script>";
    }
} else {

    echo "<script>
            alert('Acceso no válido.');
            window.location.href='AP2promo1.html';
          </script>";
}
?>
