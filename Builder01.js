//Define as partes de um carro:
class Motor{
    constructor(tipo){
        this.tipo = tipo;
    }
}
class Carroceria{
    constructor(estilo){
        this.estilo = estilo;
    }
}
class Rodas{
    constructor(tamanho){
        this.tamanho = tamanho;
    }

}
class Interior{
    constructor(cor){
        this.cor = cor;
    }
}
//Builder
class CarroBuilder{
    constructor(){
        this.motor = null;
        this.carroceria = null;
        this.rodas = null;
        this.interior = null;
    }

    addMotor(tipo){
        this.motor = new Motor(tipo);
        return this;
    }
    addCarroceria(estilo){
        this.carroceria = new Carroceria(estilo);
        return this;
    }
    addRodas(tamanho){
        this.rodas = new Rodas(tamanho);
        return this;
    }
    addInterior(cor){
        this.interior = new Interior(cor);
        return this;
    }
    construir(){
        return new Carro(this.motor, 
            this.carroceria, 
            this.rodas, 
            this.interior
        );
    }
}


//Construir carro
class Carro{
    constructor(motor, carroceria, rodas, interior){
        this.motor = motor;
        this.carroceria = carroceria;
        this.rodas = rodas;
        this.interior = interior;
    }

    mostrarDetalhes(){
        console.log(`Carro composto por: \n
            \tMotor: \t${this.motor.tipo}\n
            \tCarroceria: \t${this.carroceria.estilo}\n
            \tRodas: \t${this.rodas.tamanho}\n
            \tInterior: \t${this.interior.cor}
            `)
    }
}

//Cliente - Usando o Builder para construir um carro
const builder = new CarroBuilder();

const carro1 = builder
    .addMotor("1.3")
    .addCarroceria("Esportiva")
    .addRodas(18)
    .addInterior("Preto")
    .construir();

const carro2 = builder
    .addMotor("2.9")
    .addCarroceria("Picape")
    .addRodas(25)
    .addInterior("Vermelho")
    .construir();

const carro3 = builder
    .addMotor("V8")
    .addCarroceria("Hatch")
    .addRodas(45)
    .addInterior("Cinza")
    .construir();

carro1.mostrarDetalhes();
carro2.mostrarDetalhes();
carro3.mostrarDetalhes();