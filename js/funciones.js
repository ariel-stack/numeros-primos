        // Función principal que se ejecuta al presionar el botón
        function mostrarDatos(event) {
            // Evita que la página se refresque al enviar el formulario
            event.preventDefault();

            // Obtiene los valores y los convierte a número entero
            var inicio = parseInt(document.getElementById("inicio").value);
            var fin = parseInt(document.getElementById("fin").value);

            // Verifica si los números son negativos
            if (inicio < 0 || fin < 0) {
                alert("No se permiten números negativos");
            }

            // Variable para almacenar los números primos
            var resultado = "";

            for (var i = inicio; i <= fin; i++) {
                // Verifica si el número es primo
                if (Primo(i)) {
                    resultado += i + " ";
                }
            }
            // Muestra el resultado en el párrafo con id "numerop"
            document.getElementById("numerop").innerHTML =
                "Los números primos encontrados son:<br>" + resultado;
        }

        // Función auxiliar que verifica si un número es primo
        function Primo(num) {
            if (num <= 1) return false;

            for (var i = 2; i * i <= num; i++) {
                if (num % i === 0) return false;
            }

            return true;
        }
    