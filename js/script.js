function agregarTarea() {
    //obtenemos el valor del campo de la tarea
    let nuevaTareaTex = document.getElementById("nuevaTarea").value;

    //validamos que el valor no este vacio
    if (nuevaTareaTex === ""){
        alert("Por favor, Ingrese una tarea");
        return
    }
    //crear elemento en la lista
    let nuevaTarea = document.createElement("li")
    nuevaTarea.textContent = nuevaTareaTex + " ";

    //crear boton de eliminar
    let botonEliminar = document.createElement("button")
    botonEliminar.textContent = "Eliminar"
    botonEliminar.onclick = function() { nuevaTarea.remove();}

    //agregar boton de eliminar al elemento de la lista
    nuevaTarea.appendChild(botonEliminar);

    //agregar la tarea a la lista
    document.getElementById("listaTareas").appendChild(nuevaTarea);

    //limpiar el cuadro de texto
    document.getElementById("nuevaTarea").value = ""

}
