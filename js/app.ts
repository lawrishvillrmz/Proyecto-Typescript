const calcularEdad = (fechaNacimiento: string): number => {
    const hoy: Date = new Date();
    const fechaNac: Date = new Date(fechaNacimiento);

    let edad: number = hoy.getFullYear() - fechaNac.getFullYear();
    const mes: number = hoy.getMonth() - fechaNac.getMonth();
    const dia: number = hoy.getDate() - fechaNac.getDate();

    if(mes < 0 || (mes === 0 && dia < 0)){
        edad--;
    }
    return edad;
}

console.log(calcularEdad("2018-08-04"));